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

// // Supplier Routes
// router.get(
//   "/my-products",
//   verifyToken,
//   checkRole("supplier"),
//   getMyProducts
// );

router.get("/:id", getProduct);

router.post(
  "/",
  verifyToken,
  checkRole("supplier"),
  uploadImage.array("images", 5),
  addProduct
);

router.patch(
  "/:id",
  verifyToken,
  checkRole("supplier"),
  uploadImage.array("images", 5),
  updateProduct
);
//delete route
router.delete(
  "/:id",
  verifyToken,
  checkRole("supplier"),
  deleteProduct
);

export default router;