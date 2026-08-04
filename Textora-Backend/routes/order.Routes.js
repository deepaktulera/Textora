import express from 'express'

const router = express.Router()

router.post("/", verifyToken, checkRole("buyer"), placeOrder);
router.get("/", verifyToken, getOrders);
router.get("/:id", verifyToken, getOrder);
router.patch("/:id", verifyToken, checkRole("supplier"), updateOrder);
router.delete("/:id", verifyToken, checkRole("buyer"), cancelOrder);

export default router