import mongoose, {Schema} from "mongoose";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const userSchema = new Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true, 
            index: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowecase: true,
            trim: true, 
        },
        fullName: {
            type: String,
            required: true,
            trim: true, 
            index: true
        },
        avatar: {
            type: String, // cloudinary url
            required: true,
        },
        password: {
            type: String,
            required: [true, 'Password is required']
        },
        refreshToken: {
            type: String
        }

    },
    {
        timestamps: true
    }
)

userSchema.pre("save", async function (next) {
    if(!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 10)
    next()
})

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password)
}

userSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            username: this.username,
            fullName: this.fullName
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}
userSchema.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
            _id: this._id,
            
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}

export const User = mongoose.model("User", userSchema)
//here is delete user code ican not write it in code because i will handle it according to my schema
// ===============================================
// 🗑️ DELETE USER CONTROLLER
// ===============================================

// import User from "../models/user.model.js";

// /**
//  * @desc    Delete current logged-in user
//  * @route   DELETE /api/v1/users/delete-account
//  * @access  Private (JWT Required)
//  */
// export const deleteUserAccount = async (req, res) => {
//   try {
//     // 1️⃣ Get user ID from verified JWT middleware
//     const userId = req.user?._id;

//     if (!userId) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized request",
//       });
//     }

//     // 2️⃣ Check if user exists
//     const user = await User.findById(userId);

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     // =====================================================
//     // OPTION A ✅ SOFT DELETE (Recommended in Production)
//     // =====================================================
//     // Instead of removing user permanently,
//     // mark them as inactive (safer approach)

//     user.isDeleted = true;
//     await user.save();

//     return res.status(200).json({
//       success: true,
//       message: "Account deleted successfully (Soft Delete)",
//     });

//     // =====================================================
//     // OPTION B ❌ HARD DELETE (Permanent Delete)
//     // Uncomment below if you want permanent deletion
//     // =====================================================

//     /*
//     await User.findByIdAndDelete(userId);

//     return res.status(200).json({
//       success: true,
//       message: "Account permanently deleted",
//     });
//     */

//   } catch (error) {
//     console.error("Delete User Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Something went wrong while deleting account",
//       error: error.message,
//     });
//   }
// };