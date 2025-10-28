import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const addToCart = async(req, res) => {
    try{
        const {productId, quantity} = req.body;
        // Use a single global cart (userId: "guest")
        let cart = await Cart.findOne({userId: "guest"});
        if(!cart){
            const newCart = new Cart({userId: "guest", items: [{product: productId, quantity}]})
            await newCart.save();
            return res.status(200).json({message: "Product added to cart"})
        }
        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
        if(itemIndex !== -1){
            cart.items[itemIndex].quantity += quantity;
        }else{
            cart.items.push({product: productId, quantity});
        }
        await cart.save();
        return res.status(200).json({message: "Product added to cart"})
    }catch(error){
        console.log(error)
        res.status(500).json({message: error.message})
    }
}

export const getCart = async(req, res) => {
    try{
        let cart = await Cart.findOne({userId: "guest"}).populate("items.product");
        if(!cart){
            // Create empty cart if none exists
            cart = new Cart({userId: "guest", items: [], total: 0});
            await cart.save();
        }
        
        // Filter out items where product doesn't exist (was deleted)
        cart.items = cart.items.filter(item => item.product !== null);
        
        // Calculate total
        let total = 0;
        cart.items.forEach(item => {
            if(item.product) {
                total += item.product.price * item.quantity;
            }
        });
        cart.total = total;
        await cart.save();
        
        return res.status(200).json(cart)
    }catch(error){
        console.log(error)
        res.status(500).json({message: error.message})
    }
}

export const updateCartQuantity = async(req, res) => {
    try{
        const {productId, quantity} = req.body;
        const cart = await Cart.findOne({userId: "guest"});
        if(!cart){
            return res.status(404).json({message: "No Cart Found"})
        }
        
        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
        if(itemIndex !== -1){
            if(quantity <= 0) {
                // Remove item if quantity is 0 or negative
                cart.items.splice(itemIndex, 1);
            } else {
                cart.items[itemIndex].quantity = quantity;
            }
            await cart.save();
            return res.status(200).json({message: "Cart updated"})
        }
        return res.status(404).json({message: "Product not found in cart"})
    }catch(error){
        console.log(error)
        res.status(500).json({message: error.message})
    }
}

export const removeFromCart = async(req, res) => {
    try{
        const {id} = req.params;
        const cart = await Cart.findOne({userId: "guest"});
        if(!cart){
            return res.status(404).json({message: "No Cart Found"})
        }
        cart.items = cart.items.filter(item => item._id.toString() !== id);
        await cart.save();
        return res.status(200).json({message: "Product removed from cart"})
    }catch(error){
        console.log(error)
        res.status(500).json({message: error.message})
    }
}