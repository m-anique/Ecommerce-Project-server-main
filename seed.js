const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
  { name: "Nike Shoes", price: 5000, category: "shoes", description: "Comfortable running shoes.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
  { name: "T-Shirt", price: 1200, category: "clothing", description: "Premium cotton t-shirt.", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
  { name: "Headphones", price: 3500, category: "electronics", description: "Noise cancelling wireless headphones.", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { name: "Watch", price: 8000, category: "accessories", description: "Classic analog watch.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { name: "Backpack", price: 2500, category: "accessories", description: "Spacious backpack.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
  { name: "Sunglasses", price: 1800, category: "accessories", description: "UV protected sunglasses.", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500" },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    await Product.deleteMany({}); // purana data clear karega (agar kuch hai)
    console.log("🗑️ Old products removed");

    await Product.insertMany(products);
    console.log("🌱 Products seeded successfully!");

    process.exit();
  } catch (err) {
    console.error("❌ Seeding error:", err.message);
    process.exit(1);
  }
};

seedDB();