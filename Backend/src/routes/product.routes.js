import express from "express"
import authMiddleware from "../middlewares/auth.middleware.js"
import admin from "../middlewares/admin.middleware.js"
import multer from "multer"
import { getAllProducts,createProduct,getProductById,updateProduct,deleteProduct } from "../controllers/product.controller.js"


const upload=multer({dest:'public/uploads/'})

const router=express.Router()

router.get("/",getAllProducts)

router.post("/admin/createproduct",authMiddleware.protect,admin,upload.single("image"),createProduct)

router.get("/:id",getProductById)

router.put("/admin/updateproduct/:id",authMiddleware.protect,admin,upload.single("imageUrl"),updateProduct)

router.delete("/admin/deleteproduct/:id",authMiddleware.protect,admin,deleteProduct)
    






export default router

