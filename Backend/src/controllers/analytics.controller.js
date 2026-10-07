import User from "../models/user.model.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";



const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalOrders = await Order.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, total: { $sum: "$totalAmount" } } },
    ]); 
    
    const revenue = totalRevenue[0] ? totalRevenue[0].total : 0;

    // const orders= await Order.find({})
    // const totalRevenue = orders.reduce((acc, order) => acc + order.totalAmount, 0); we can use both method
   
    res.status(200).json({
      totalUsers,
      totalOrders,
      totalProducts,
      revenue,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching admin stats", error });
  } 
}

export { getAdminStats }