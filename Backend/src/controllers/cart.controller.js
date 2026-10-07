import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";

// cart ko product details ke saath bhejne ka helper
const getPopulatedCart = (userId) =>
  Cart.findOne({ user: userId }).populate("items.product", "name price imageUrl stock");

const getCart = async (req, res) => {
  try {
    const cart = await getPopulatedCart(req.user.id);
    res.json(cart || { items: [] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });
    if (product.stock < 1) return res.status(400).json({ message: "Out of stock" });

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) cart = new Cart({ user: req.user.id, items: [] });

    const item = cart.items.find((i) => i.product.toString() === productId);

    if (item) {
      const newQty = item.quantity + Number(quantity);
      if (newQty > product.stock) {
        return res.status(400).json({ message: `Sirf ${product.stock} stock bacha hai` });
      }
      item.quantity = newQty;
    } else {
      cart.items.push({ product: productId, quantity: Number(quantity) });
    }

    await cart.save();
    res.status(200).json(await getPopulatedCart(req.user.id));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find((i) => i.product.toString() === productId);
    if (!item) return res.status(404).json({ message: "Item not in cart" });

    const product = await Product.findById(productId);
    if (quantity > product.stock) {
      return res.status(400).json({ message: `Sirf ${product.stock} stock bacha hai` });
    }

    if (quantity < 1) {
      cart.items = cart.items.filter((i) => i.product.toString() !== productId);
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    res.json(await getPopulatedCart(req.user.id));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((i) => i.product.toString() !== req.params.productId);
    await cart.save();
    res.json(await getPopulatedCart(req.user.id));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getCart, addToCart, updateCartItem, removeFromCart };