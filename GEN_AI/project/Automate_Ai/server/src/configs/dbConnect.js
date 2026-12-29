import mongoose from "mongoose";
import config from "./config.js";
const dbConnect = async () => {
    try {
        await mongoose.connect(config.MONGO_SECRET);
        console.log("MongoDB connected!");
    } catch (err) {
        console.error("MongoDB connection error:", err.message);
        process.exit(1);
    }
};

export default dbConnect;
