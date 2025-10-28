import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config({ path: "../.env" });

const products = [
  {
    name: "Wireless Headphones",
    price: 2999,
    description: "High-quality wireless headphones with noise cancellation",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop"
  },
  {
    name: "Smart Watch",
    price: 4999,
    description: "Feature-rich smartwatch with fitness tracking",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop"
  },
  {
    name: "Laptop Stand",
    price: 1499,
    description: "Ergonomic aluminum laptop stand",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop"
  },
  {
    name: "Mechanical Keyboard",
    price: 3499,
    description: "RGB mechanical keyboard with blue switches",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop"
  },
  {
    name: "Wireless Mouse",
    price: 1299,
    description: "Ergonomic wireless mouse with precision tracking",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop"
  },
  {
    name: "USB-C Hub",
    price: 2499,
    description: "7-in-1 USB-C hub with multiple ports",
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=300&h=300&fit=crop"
  },
  {
    name: "Phone Case",
    price: 599,
    description: "Protective phone case with shock absorption",
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300&h=300&fit=crop"
  },
  {
    name: "Portable Charger",
    price: 1999,
    description: "20000mAh portable power bank",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=300&h=300&fit=crop"
  },
  {
    name: "Bluetooth Speaker",
    price: 3299,
    description: "Waterproof portable speaker with 360° sound",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop"
  },
  {
    name: "Webcam HD",
    price: 2799,
    description: "1080p webcam with auto-focus and built-in mic",
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=300&fit=crop"
  },
  {
    name: "Gaming Controller",
    price: 3999,
    description: "Wireless gaming controller with haptic feedback",
    image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=300&h=300&fit=crop"
  },
  {
    name: "Monitor 27 inch",
    price: 15999,
    description: "4K UHD monitor with HDR support",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=300&fit=crop"
  },
  {
    name: "Desk Lamp LED",
    price: 1899,
    description: "Adjustable LED desk lamp with touch controls",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=300&fit=crop"
  },
  {
    name: "External SSD 1TB",
    price: 7999,
    description: "Ultra-fast portable SSD with USB-C",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&h=300&fit=crop"
  },
  {
    name: "Microphone USB",
    price: 4499,
    description: "Professional USB microphone for streaming",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=300&h=300&fit=crop"
  },
  {
    name: "Cable Organizer",
    price: 499,
    description: "Magnetic cable management system",
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=300&h=300&fit=crop"
  },
  {
    name: "Laptop Backpack",
    price: 2299,
    description: "Water-resistant backpack with laptop compartment",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop"
  },
  {
    name: "Wireless Earbuds",
    price: 3499,
    description: "True wireless earbuds with active noise cancellation",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop"
  },
  {
    name: "Graphics Tablet",
    price: 8999,
    description: "Digital drawing tablet with pressure sensitivity",
    image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=300&h=300&fit=crop"
  },
  {
    name: "Ring Light",
    price: 1799,
    description: "LED ring light with tripod for content creation",
    image: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=300&h=300&fit=crop"
  },
  {
    name: "Phone Tripod",
    price: 899,
    description: "Flexible smartphone tripod with remote",
    image: "https://images.unsplash.com/photo-1606986628249-e2d37f0f0e4f?w=300&h=300&fit=crop"
  },
  {
    name: "Screen Protector",
    price: 399,
    description: "Tempered glass screen protector",
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300&h=300&fit=crop"
  },
  {
    name: "HDMI Cable 2m",
    price: 599,
    description: "High-speed HDMI cable 4K support",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop"
  },
  {
    name: "Cooling Pad",
    price: 1599,
    description: "Laptop cooling pad with adjustable fans",
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=300&h=300&fit=crop"
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products");

    // Insert new products
    await Product.insertMany(products);
    console.log(`${products.length} products seeded successfully`);

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
