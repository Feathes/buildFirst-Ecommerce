import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import admin from "../middlewares/admin.middleware.js";
import { getAdminStats } from "../controllers/analytics.controller.js";

const router = express.Router();

router.get("/", authMiddleware.protect, admin, getAdminStats);


export default router;