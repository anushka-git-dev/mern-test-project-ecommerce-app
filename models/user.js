import mongoose from "mongoose";

const userSchema = mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true    
        },
        firstName: {
            type: String,
            required: true
        },
        lastName: {
            type: String,
            required: true  
        },
        password: {
            type: String,
            required: true
        },
        role: {
            type: String,
            required: true,
            default: "customer" //admin & customer
        },
        isBlocked: {
            type: Boolean,
            required: true,
            default: false
        },
        img: {
            type: String,
            required: false,
            default: "https://pixabay.com/vectors/user-people-man-avatar-297330/"
        }
    }
);

const User = mongoose.model("users", userSchema);

export default User;
