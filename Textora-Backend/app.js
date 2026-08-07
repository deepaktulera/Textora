import express from "express";
import dotenv from "dotenv";
import cors from 'cors'
import connectDatabase from "./config/database.js";


import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import userRoutes from "./routes/user.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import orderRoutes from "./routes/order.routes.js";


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