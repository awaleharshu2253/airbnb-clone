
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/User");

const testUser = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("Database connected!");

        const user = new User({
            name: "Test User",
            email: "testuser@gmail.com",
            password: "test123456",
            role: "guest"
        });

        await user.save();

        console.log("User saved successfully!");
        console.log(user);

    } catch (error) {
        console.log("Error:", error.message);

    } finally {
        await mongoose.disconnect();
    }
};

testUser();
