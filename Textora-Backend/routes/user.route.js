import express from "express";

import { verifyToken } from "../middleware/verifyToken.js";
import { deleteUser, getProfile, getUser, getUsers, updateUser } from "../controller/user.controller.js";

const router = express.Router();

// Public
router.get("/", getUsers);

// Protected
router.get("/profile", verifyToken, getProfile);

router.get("/:id", verifyToken, getUser);

router.patch("/:id", verifyToken, updateUser);

router.delete("/:id", verifyToken, deleteUser);

export default router;