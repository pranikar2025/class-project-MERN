
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
const errormiddleware = require("./middleware/errorhandlingmiddleware");

dotenv.config();

// Create Express application
const app = express();

// Connect MongoDB
connectDB();

// Allowed frontend origins
const allowedorigins = [
    "http://localhost:5173"
];

// CORS configuration
const corsOptions = {
    origin: function (origin, callback) {
        if (!origin) {
            return callback(null, true);
        }

        if (allowedorigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

// Middlewares
app.use(cors(corsOptions));
app.use(express.json());

// Import routes
const userRoutes = require("./Routes/userRoutes");
const authRoutes = require("./Routes/authRoutes");

// API routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

// Error middleware (must come after routes)
app.use(errormiddleware);

// Start server
app.listen(5001, () => {
    console.log("Server is running on port 5001");
});
