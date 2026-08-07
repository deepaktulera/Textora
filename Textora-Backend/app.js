import express from "express";
import dotenv from "dotenv";
import cors from 'cors'
import connectDatabase from "./config/database.js";

import authRoutes from "./routes/auth.Routes.js";
import productRoutes from "./routes/product.Routes.js";
import userRoutes from "./routes/user.Routes.js";
import cartRoutes from "./routes/cart.Routes.js";
import orderRoutes from "./routes/order.Routes.js";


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