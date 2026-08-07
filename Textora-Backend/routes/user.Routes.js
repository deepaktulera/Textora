import express from "express";
import {
    deleteUser,
    getUser,
    getUsers,
    getProfile,
    updateUser,
} from "../controllers/user.Controller.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

// Public
router.get("/", getUsers);

// Protected
router.get("/profile", verifyToken, getProfile);

router.get("/:id", verifyToken, getUser);

router.patch("/:id", verifyToken, updateUser);

router.delete("/:id", verifyToken, deleteUser);

export default router;