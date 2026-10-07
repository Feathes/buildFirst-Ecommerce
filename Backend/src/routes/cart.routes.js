import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import { getCart, addToCart, updateCartItem, removeFromCart } from "../controllers/cart.controller.js";

const router = express.Router();

router.get("/", authMiddleware.protect, getCart);
router.post("/add", authMiddleware.protect, addToCart);
router.put("/update", authMiddleware.protect, updateCartItem);
router.delete("/remove/:productId", authMiddleware.protect, removeFromCart);

export default router;