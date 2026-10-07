import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import admin from "../middlewares/admin.middleware.js";
import { createPaymentOrder } from "../controllers/payment.controller.js";
import { createOrder, getMyOrders, getallOrders, updateOrderStatus } from "../controllers/order.controller.js";

const router = express.Router();

router.post("/payment", authMiddleware.protect, createPaymentOrder);
router.post("/", authMiddleware.protect, createOrder);
router.get("/my", authMiddleware.protect, getMyOrders);

router.get("/admin/all", authMiddleware.protect, admin, getallOrders);
router.put("/admin/:id/status", authMiddleware.protect, admin, updateOrderStatus);

export default router;