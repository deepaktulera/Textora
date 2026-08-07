import jwt from "jsonwebtoken";
import User from "../models/User.model.js";

// Verify JWT Token
export async function verifyToken(req, res, next) {
    try {

        // Get authorization header
        const authHeader = req.headers.authorization;

        // Check if header exists
        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: "Authorization header is missing.",
            });
        }

        // Check Bearer format
        if (!authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Invalid authorization format.",
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.SECRET_KEY);

        // Find user
        const user = await User.findById(decoded.id).select("-password");

        // Check user exists
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        // Attach user to request
        req.user = user;

        next();

    } catch (error) {

        console.error("Verify Token Error:", error);

        // JWT Expired
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Token expired. Please login again.",
            });
        }

        // Invalid JWT
        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({
                success: false,
                message: "Invalid token.",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}