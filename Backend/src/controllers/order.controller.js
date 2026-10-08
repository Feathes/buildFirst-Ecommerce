import crypto from "crypto";
import Order from "../models/order.model.js";
import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";
import sendEmail from "../utils/sendEmail.js";
import { calcTotal } from "../utils/calcTotal.js";

const ALLOWED_STATUS = ["pending", "shipped", "delivered", "cancelled"];

// USER: payment ke baad order banao
const createOrder = async (req, res) => {
  try {
    const { address, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const required = ["fullName", "street", "city", "state", "country", "postalCode"];
    if (!address || required.some((f) => !address[f])) {
      return res.status(400).json({ message: "Complete address is required" });
    }
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: "Payment details missing" });
    }

    // 1. signature verify
    const expected = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expected !== razorpay_signature) {
      return res.status(400).json({ message: "Payment verification failed" });
    }

    // 2. duplicate order na bane
    const exists = await Order.findOne({ paymentId: razorpay_payment_id });
    if (exists) return res.status(200).json({ message: "Order already created", order: exists });

    // 3. cart DB se
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // 4. stock check + items snapshot stock checck akrne kai liye
    const items = [];
    for (const item of cart.items) {
      const p = item.product;
      if (!p) return res.status(400).json({ message: "A product in your cart no longer exists" });
      if (item.quantity > p.stock) {
        return res.status(400).json({ message: `${p.name}: sirf ${p.stock} stock bacha hai` });
      }
      items.push({
        productId: p._id,
        name: p.name,
        imageUrl: p.imageUrl,
        quantity: item.quantity,
        price: p.price,
      });
    }

    // 5. total backend par
    const { subtotal, shipping, total } = calcTotal(cart.items);

    // 6. order
    const order = await Order.create({
      user: req.user._id,
      items,
      subtotal,
      shipping,
      totalAmount: total,
      address,
      paymentId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
    });

    // 7. stock kam, cart khali
    for (const i of items) {
  const qty = Number(i.quantity);
  await Product.findByIdAndUpdate(i.productId, { $inc: { stock: -qty } });
}
    cart.items = [];
    await cart.save();

    // 8. email (fail ho to bhi order safe)
    try {
      await sendEmail(
        req.user.email,
        "Order Confirmation",
        `Dear ${req.user.name},\n\nYour order has been placed.\n\nOrder ID: ${order._id}\nTotal Amount: ₹${total}\nPayment ID: ${razorpay_payment_id}\n\nThank you for shopping with us!`
      );
    } catch (mailError) {
      console.log("Email failed:", mailError.message);
    }

    res.status(201).json({ message: "Order created successfully", order });
  } catch (error) {
    res.status(500).json({ message: "Error creating order", error: error.message });
  }
};

// user kai orders

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error: error.message });
  }
};


// admin kai all orders
const getallOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Error fetching all orders", error: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!ALLOWED_STATUS.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: false }  
    );

    if (!order) return res.status(404).json({ message: "Order not found" });

    res.status(200).json({ message: "Order status updated successfully", order });
  } catch (error) {
    console.log("updateOrderStatus error:", error);   // terminal mein asli wajah
    res.status(500).json({ message: error.message || "Error updating order status" });
  }
};

export { createOrder, getMyOrders, getallOrders, updateOrderStatus };