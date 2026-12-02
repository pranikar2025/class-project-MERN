
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
require("dotenv").config();
const connectDB = require("./config/db");
const userRoutes = require("./Routes/userRoute");
require("dotenv").config();
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);

const PORT = 5001;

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
