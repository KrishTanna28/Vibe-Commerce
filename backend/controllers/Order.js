import Order from "../models/Order.js";
import Cart from "../models/Cart.js";

export const createOrder = async (req, res) => {
    try {
        const { name, email } = req.body;
        
        // Get the guest cart
        const cart = await Cart.findOne({userId: "guest"}).populate("items.product");
        
        if(!cart || cart.items.length === 0) {
            return res.status(400).json({ error: "Cart is empty" });
        }
        
        // Calculate total
        let total = 0;
        const cartItems = cart.items.map(item => {
            total += item.product.price * item.quantity;
            return {
                product: item.product._id,
                quantity: item.quantity
            };
        });
        
        // Create order
        const order = new Order({
            user: { name, email },
            cartItems,
            total
        });
        await order.save();
        
        // Clear the cart
        cart.items = [];
        cart.total = 0;
        await cart.save();
        
        res.status(201).json(order);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to create order" });
    }
}