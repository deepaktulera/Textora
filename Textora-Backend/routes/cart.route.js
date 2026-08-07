import express from "express";

import { verifyToken } from "../middleware/verifyToken.js";
import { checkRole } from "../middleware/checkRole.js";
import { addToCart, getCart, removeFromCart, updateCart } from "../controller/cart.controller.js";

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