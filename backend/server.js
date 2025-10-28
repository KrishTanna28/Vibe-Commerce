import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import ProductRoutes from "./routes/Product.js";
import CartRoutes from "./routes/Cart.js";
import OrderRoutes from "./routes/Order.js";

dotenv.config({ path: "../.env" });
const PORT = process.env.PORT;

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/products", ProductRoutes);
app.use("/api/cart", CartRoutes);
app.use("/api/checkout", OrderRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})