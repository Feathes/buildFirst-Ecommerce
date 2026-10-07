import Product from "../models/product.model.js";
import cloudinary from "../config/cloudinary.js";

const getAllProducts = async (req, res) => {
  try {
    const allproducts = await Product.find({});
    res.json(allproducts);
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(400).json("product not found");
    }
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};

const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body;

    console.log("file:", req.file);   // debug, baad mein hata dena

    if (!req.file) {
      return res.status(400).json({ message: "Product image is required" });
    }

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "shopnest/products",
    });

    const product = await Product.create({
      name, description, price, category, stock,
      imageUrl: result.secure_url,
    });

    res.status(201).json(product);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message || "server error" });
  }
};


const updateProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;

        const updateData = { name, description, price, category, stock };

        // agar naya image upload hui hai to usko bhi update object me add karo
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            updateData.imageUrl = result.secure_url;
        }

        // undefined fields ko hata do (jo body me nahi bheje gaye) - warna wo existing value ko overwrite kar denge
        Object.keys(updateData).forEach(
            (key) => updateData[key] === undefined && delete updateData[key]
        );

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};


const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id); 
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

export {getAllProducts,getProductById,createProduct,updateProduct,deleteProduct}
