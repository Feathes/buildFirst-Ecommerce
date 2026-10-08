import mongoose from "mongoose";

const ProductScheama=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    stock: { type: Number, default: 0, min: 0 },
    imageUrl:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        default:0
    },
    numReviews:{
        type:Number,
        default:0
    }
},{timestamps:true})

const Product=mongoose.model("Product",ProductScheama)

export default Product

