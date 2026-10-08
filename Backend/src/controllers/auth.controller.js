import User from "../models/user.model.js"
import jwt from "jsonwebtoken"
import {sendEmail} from "../utils/sendEmail.js"
import bcrypt from "bcryptjs"

const generateToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"7d"})
}

const sanitizeUser = (user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    verified: user.verified,
    createdAt: user.createdAt,
});


const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existinguser = await User.findOne({ email });
        if (existinguser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hash = bcrypt.hashSync(password, 10);
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        const user = await User.create({
            name,
            email,
            password: hash,
            otp,
            otpExpiry: Date.now() + 10 * 60 * 1000,
        });


    const message = `Your OTP for registering on Shopnest is ${otp}`;
     const info = await sendEmail(email, "Welcome to Shopnest - Your OTP", message);
     console.log("Email send result:", info);


        return res.status(201).json({
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            message: "User registered successfully. Please verify OTP sent to your email.",
            
        });

    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};


const verifyOtp = async (req, res) => {
    try {
        const { email,otp } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (user.verified) {
            return res.status(400).json({ message: "User already verified" });
        }

        if (user.otp !== otp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }

        if (user.otpExpiry < Date.now()) {
            return res.status(400).json({ message: "OTP expired, please request a new one" });
        }

        user.verified = true;
        user.otp = undefined;       // OTP clear kar do, dobara use na ho
        user.otpExpiry = undefined;
        await user.save();

        const token = generateToken(user._id);
        res.cookie("token", token);

       return res.status(200).json({
    message: "Account verified successfully",
    user: sanitizeUser(user),
});

    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const isMatchPassword = bcrypt.compareSync(password, user.password);
        if (!isMatchPassword) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const token = generateToken(user._id);
        res.cookie("token", token);

        return res.status(200).json({
           message: "Login successful",
           user: sanitizeUser(user),
        });

    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

const getUsers=async(req,res)=>{
    try {
        const users=await User.find({}).select("-password")
        res.json(users)
        
    } catch (error) {
        res.status(500).json({message:"server error"})
    }
}

const getme = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ user });
    } catch (error) {
        res.status(500).json({ message: "server error" });
    }
};




const logoutUser=async(req,res)=>{
    res.cookie("token","",{expires:new Date(0)})
    res.json({message:"User logged out successfully"})
}





const authcontroller = {registerUser,loginUser,logoutUser,getUsers,verifyOtp,getme}

export default authcontroller