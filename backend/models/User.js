
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// Create User Schema
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            minlength: 6
        },

        role: {
            type: String,
            enum: ["guest", "host"],
            default: "guest"
        },

        profileImage: {
            type: String,
            default: ""
        }
    },
    { timestamps: true }
);

// Hash password before saving
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});

// Create User Model
const User = mongoose.model("User", userSchema);

module.exports = User;
