import mongoose from "mongoose";
import dotenv from "dotenv";
import Cart from "./models/Cart.js";

dotenv.config({ path: "../.env" });

async function clearCart() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected");

    // Clear all carts
    await Cart.deleteMany({});
    console.log("All carts cleared successfully");

    process.exit(0);
  } catch (error) {
    console.error("Error clearing carts:", error);
    process.exit(1);
  }
}

clearCart();
