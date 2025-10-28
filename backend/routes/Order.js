import express from "express";
import { createOrder } from "../controllers/Order.js";
const router = express.Router();

router.post("/", createOrder);

export default router;
