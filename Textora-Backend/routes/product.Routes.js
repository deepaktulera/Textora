import express from "express";
import {
  addProduct,
  allProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

import { verifyToken } from "../middleware/verifyToken.js";
import { checkRole } from "../middleware/checkRole.js";
import uploadImage from "../middleware/uploadImage.js";

const router = express.Router();

// Public Routes
router.get("/", allProducts);
router.get("/:id", getProduct);

// Supplier Routes
router.post("/", verifyToken, checkRole("supplier"), uploadImage.array("images", 5), addProduct);
router.patch("/:id", verifyToken, checkRole("supplier"), uploadImage.array("images", 5), updateProduct);
router.delete("/:id", verifyToken, checkRole("supplier"), deleteProduct);

export default router;