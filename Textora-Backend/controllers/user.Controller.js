import User from "../models/User.model.js";

// Get All Users
export async function getUsers(req, res) {
    try {

        const users = await User.find().select("-password");

        return res.status(200).json({
            success: true,
            count: users.length,
            users,
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });

    }
}

// Get Logged In User
export async function getProfile(req, res) {

    try {

        return res.status(200).json({
            success: true,
            user: req.user,
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });

    }

}

// Get Single User
export async function getUser(req, res) {

    try {

        const user = await User.findById(req.params.id).select("-password");

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found.",
            });

        }

        return res.status(200).json({
            success: true,
            user,
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });

    }

}

// Update Profile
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
            message: "Profile Updated Successfully.",
            user: updatedUser,
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });

    }

}

// Delete Profile
export async function deleteUser(req, res) {

    try {

        await User.findByIdAndDelete(req.user._id);

        return res.status(200).json({
            success: true,
            message: "Account Deleted Successfully.",
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });

    }

}