import express from "express";
import { addToCart, getCart, removeFromCart, updateCartQuantity } from "../controllers/Cart.js";
const router = express.Router();

router.post("/", addToCart);
router.get("/", getCart);
router.put("/", updateCartQuantity);
router.delete("/:id", removeFromCart);

export default router;