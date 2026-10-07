import mongoose from "mongoose";
import express from "express"
import cors from "cors"
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/auth.routes.js"
import productRoutes from "./src/routes/product.routes.js"
import orderRoutes from "./src/routes/order.routes.js"
import analyticsroutes from "./src/routes/anylytics.routes.js"
import cartRoutes from "./src/routes/cart.routes.js"
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);




import dotenv from 'dotenv';
import cookieParser from "cookie-parser";
dotenv.config();

connectDB()



const app=express()

app.use(cors(
     {
        origin:["http://localhost:3000","http://127.0.0.1:3000"],
        credentials:true,
        methods:["GET","POST","PUT","DELETE"],
        allowedHeaders:["Content-Type","Authorization"],
    }
))
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))


app.get("/",(req,res)=>{
    res.send("working website")
})

app.use("/api/auth",authRoutes)
app.use("/api/products",productRoutes)
app.use("/api/cart",cartRoutes)
app.use("/api/orders",orderRoutes)
app.use("/api/analytics",analyticsroutes)

app.use(express.static(path.join(__dirname, "../frontend/build")));
app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/build", "index.html"));
});

app.listen(process.env.PORT || 8000,()=>{
    console.log("server is running on port 3000")
})
