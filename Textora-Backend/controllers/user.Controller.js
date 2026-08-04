import User from "../models/User.model.js";

// Get all users
export async function getUsers(req, res) {
    try {
        const users = await User.find().select("-password");

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully.",
            users,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Get single user
export async function getUser(req, res) {
    try {
        const { id } = req.params;

        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "User fetched successfully.",
            user,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Get logged-in user
export async function getProfile(req, res) {
    try {
        return res.status(200).json({
            success: true,
            user: req.user,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Update logged-in user
export async function updateUser(req, res) {
    try {
        const { fullName, avatar } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            req.user._id,
            {
                fullName,
                avatar,
            },
            {
                new: true,
                runValidators: true,
            }
        ).select("-password");

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            user: updatedUser,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Delete logged-in user
export async function deleteUser(req, res) {
    try {
        await User.findByIdAndDelete(req.user._id);

        return res.status(200).json({
            success: true,
            message: "Account deleted successfully.",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}