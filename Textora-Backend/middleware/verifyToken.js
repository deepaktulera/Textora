import jwt from "jsonwebtoken";
import User from "../models/User.model.js";

export async function verifyToken(req, res, next) {
    try {
        // Get Authorization header
        const header = req.headers.authorization;

        if (!header) {
            return res.status(401).json({
                success: false,
                message: "Authorization header is missing.",
            });
        }

        // Check Bearer token format
        if (!header.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Invalid authorization format.",
            });
        }

        // Extract token
        const token = header.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token is missing.",
            });
        }

        // Verify JWT
        const decoded = jwt.verify(token, process.env.SECRET_KEY);

        // Find user
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        // Attach user to request
        req.user = user;

        // Continue
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token.",
        });
    }
}