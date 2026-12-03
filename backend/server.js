
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const authRoutes=require("./Routes/authRoutes");
const connectDB = require("./config/db");
const userRoutes = require("./Routes/userRoutes");
const {errormiddleware}=require("./middleware/errorhandlingmiddleware");

// Create Express application FIRST
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/auth",authRoutes);
app.use(errormiddleware);
// Test route
app.get("/", (req, res) => {
    res.send("Truck Broker Backend is running");
});

// Port
const PORT = process.env.PORT || 5001;

// Start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server startup failed:", error.message);
    }
};

startServer();
