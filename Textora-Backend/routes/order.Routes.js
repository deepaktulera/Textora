import express from "express";

import {
    placeOrder,
    getOrders,
    getOrder,
    updateOrder,
    cancelOrder,
} from "../controllers/order.controller.js";

import { verifyToken } from "../middleware/verifyToken.js";
import { checkRole } from "../middleware/checkRole.js";

const router = express.Router();

// Buyer Routes
router.post(
    "/",
    verifyToken,
    checkRole("buyer"),
    placeOrder
);

// Buyer & Supplier
router.get(
    "/",
    verifyToken,
    getOrders
);

router.get(
    "/:id",
    verifyToken,
    getOrder
);

// Supplier Routes
router.patch(
    "/:id",
    verifyToken,
    checkRole("supplier"),
    updateOrder
);

// Buyer Routes
router.delete(
    "/:id",
    verifyToken,
    checkRole("buyer"),
    cancelOrder
);

export default router;