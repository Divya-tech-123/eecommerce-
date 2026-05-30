import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import fs from 'fs';
import { fileURLToPath } from "url";
import path from "path";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import Product from './models/Product.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Ensure uploads folder exists and serve it statically
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads', { recursive: true });
}
app.use('/uploads', express.static('uploads'));
// Serve built front‑end assets
app.use(express.static(path.join(__dirname, '..', 'shopease', 'dist')));
// SPA fallback – serve index.html for any non‑API route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'shopease', 'dist', 'index.html'));
});

// Database Connection & Auto-Seeding
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/eecommerce';
const PORT = process.env.PORT || 5000;

const seedProducts = [
  {
    name: "Keychron K2 Mechanical Keyboard",
    description: "An 84-key wireless mechanical keyboard with Gateron switches and RGB backlighting. Tactile, compact, and compatible with Mac & Windows.",
    price: 89.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=60",
    rating: 4.5,
    countInStock: 15
  },
  {
    name: "Sony WH-1000XM4 Headphones",
    description: "Industry-leading noise-canceling wireless over-ear headphones with 30 hours battery life and touch sensor controls.",
    price: 278.00,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60",
    rating: 4.8,
    countInStock: 8
  },
  {
    name: "Minimalist Leather Wallet",
    description: "Handcrafted full-grain leather wallet featuring RFID blocking, a quick-access card slot, and a ultra-slim profile.",
    price: 34.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1627124765135-56673fc3f3f0?w=600&auto=format&fit=crop&q=60",
    rating: 4.2,
    countInStock: 25
  },
  {
    name: "Ergonomic Mesh Office Chair",
    description: "High-back desk chair featuring adjustable 3D armrests, lumbar support, and breathable mesh fabric for all-day comfort.",
    price: 189.50,
    category: "Home & Office",
    image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=60",
    rating: 4.6,
    countInStock: 5
  },
  {
    name: "ActiveFit Smartwatch v2",
    description: "Waterproof fitness tracker with continuous heart rate monitoring, sleep analysis, built-in GPS, and 7-day battery life.",
    price: 119.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=600&auto=format&fit=crop&q=60",
    rating: 4.4,
    countInStock: 12
  },
  {
    name: "Premium Ceramic Coffee Mug",
    description: "A set of 2 minimalist matte black ceramic mugs, double-walled for insulation and finished with a comfortable handle.",
    price: 24.99,
    category: "Home & Office",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=60",
    rating: 4.3,
    countInStock: 30
  },
  {
    name: "Ergonomic Desk Lamp",
    description: "LED desk lamp with adjustable brightness and color temperature.",
    price: 55,
    category: "Home & Office",
    image: "https://images.unsplash.com/photo-1580635581543-9f4825f5be65",
    rating: 4.6,
    countInStock: 30
  },
  {
    name: "Standing Desk",
    description: "Height-adjustable standing desk for ergonomic workspace.",
    price: 250,
    category: "Home & Office",
    image: "https://images.unsplash.com/photo-1582582425946-2c925952f11c",
    rating: 4.7,
    countInStock: 10
  },
  {
    name: "Silicone Phone Case",
    description: "Durable silicone case for smartphone protection.",
    price: 20,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    rating: 4.4,
    countInStock: 40
  },
  {
    name: "Stainless Steel Water Bottle",
    description: "Insulated stainless steel bottle, keeps drinks cold/hot.",
    price: 25,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1517495308575-572768b82ddf",
    rating: 4.5,
    countInStock: 35
  },
  {
    name: "Minimalist Leather Wallet",
    description: "Sleek minimal leather wallet with RFID blocking.",
    price: 35,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    rating: 4.3,
    countInStock: 20
  }
];

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('MongoDB Connected Successfully!');
    // Check if products exist, if not, seed
    const count = await Product.countDocuments();
    if (count === 0) {
      console.log('No products found. Seeding initial products...');
      await Product.insertMany(seedProducts);
      console.log('Initial products seeded successfully.');
    }
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

// Routes
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/cart', cartRoutes);

// Base route
app.get('/', (req, res) => {
  res.send('API is running successfully!');
});
// Note: the SPA fallback is already defined earlier; this keeps the base API route intact

// Error handling middleware
app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
