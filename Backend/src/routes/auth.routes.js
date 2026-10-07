import express from "express"
import authMiddleware from "../middlewares/auth.middleware.js"

import authcontroller from "../controllers/auth.controller.js"
import admin from "../middlewares/admin.middleware.js"

const router=express.Router()

router.post("/register",authcontroller.registerUser)
router.post("/login",authcontroller.loginUser)
router.get("/logout",authMiddleware.protect,authcontroller.logoutUser)
router.get("/admin/getUsers",authMiddleware.protect,admin,authcontroller.getUsers)
router.post("/verifyOtp",authcontroller.verifyOtp)
router.get("/getme",authMiddleware.protect,authcontroller.getme)


export default router

