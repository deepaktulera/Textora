import express from "express";
import dotenv from "dotenv";
import cors from 'cors'
import connectDatabase from "./config/database.js";


import authRoutes from "./routes/auth.route.js";
import productRoutes from "./routes/product.route.js";
import userRoutes from "./routes/user.route.js";
import cartRoutes from "./routes/cart.route.js";
import orderRoutes from "./routes/order.route.js";


dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors())

// Routes
app.use("/auth", authRoutes);
app.use("/product", productRoutes);
app.use("/user", userRoutes);
app.use("/cart", cartRoutes);
app.use("/order", orderRoutes);

// Database Connection
connectDatabase();

export default app;