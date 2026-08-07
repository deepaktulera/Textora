import express from "express";

import {
    addToCart,
    getCart,
    updateCart,
    removeFromCart,
} from "../controllers/cart.controller.js";

import { verifyToken } from "../middleware/verifyToken.js";
import { checkRole } from "../middleware/checkRole.js";

const router = express.Router();

// Buyer Routes

router.post(
    "/",
    verifyToken,
    checkRole("buyer"),
    addToCart
);

router.get(
    "/",
    verifyToken,
    checkRole("buyer"),
    getCart
);

router.patch(
    "/:productId",
    verifyToken,
    checkRole("buyer"),
    updateCart
);

router.delete(
    "/:productId",
    verifyToken,
    checkRole("buyer"),
    removeFromCart
);

export default router;