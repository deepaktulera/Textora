import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, Shield, Save, Trash2 } from "lucide-react";

import Navbar from "../components/Navbar";
import useAuth from "../hooks/useAuth";
import {
    getProfile,
    updateProfile,
    deleteProfile,
} from "../services/userService";

const Profile = () => {

    const navigate = useNavigate();

    const {
        user,
        logout,
        updateAuthUser,
    } = useAuth();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        avatar: "",
    });

    // Load Profile
    useEffect(() => {

        async function fetchProfile() {

            try {

                const response = await getProfile();

                setFormData({
                    fullName: response.user.fullName || "",
                    avatar: response.user.avatar || "",
                });

            } catch (error) {

                console.log(error);

                setFormData({
                    fullName: user?.fullName || "",
                    avatar: user?.avatar || "",
                });

            } finally {

                setLoading(false);

            }

        }

        fetchProfile();

    }, [user]);

    // Handle Input
    function handleChange(e) {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

    }

    // Update Profile
    async function handleSubmit(e) {

        e.preventDefault();

        if (!formData.fullName.trim()) {
            alert("Full Name is required.");
            return;
        }

        try {

            setSaving(true);

            const response = await updateProfile(formData);

            if (updateAuthUser) {
                updateAuthUser(response.user);
            }

            alert("Profile Updated Successfully.");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to update profile."
            );

        } finally {

            setSaving(false);

        }

    }

    // Delete Account
    async function handleDelete() {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete your account?"
        );

        if (!confirmDelete) return;

        try {

            await deleteProfile();

            logout();

            navigate("/register");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to delete account."
            );

        }

    }

    if (loading) {

        return (
            <>
                <Navbar />

                <div className="min-h-[70vh] flex justify-center items-center text-xl font-semibold">
                    Loading Profile...
                </div>
            </>
        );

    }

    return (

        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 py-10">

                <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">

                    <h1 className="text-3xl font-bold mb-8">
                        My Profile
                    </h1>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >

                        <div>

                            <label className="block font-semibold mb-2">
                                Full Name
                            </label>

                            <div className="relative">

                                <User
                                    size={20}
                                    className="absolute left-3 top-3 text-gray-500"
                                />

                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg pl-11 pr-4 py-3"
                                    required
                                />

                            </div>

                        </div>

                        <div>

                            <label className="block font-semibold mb-2">
                                Email
                            </label>

                            <div className="relative">

                                <Mail
                                    size={20}
                                    className="absolute left-3 top-3 text-gray-500"
                                />

                                <input
                                    type="email"
                                    value={user?.email || ""}
                                    readOnly
                                    className="w-full border rounded-lg pl-11 pr-4 py-3 bg-gray-100"
                                />

                            </div>

                        </div>

                        <div>

                            <label className="block font-semibold mb-2">
                                Role
                            </label>

                            <div className="relative">

                                <Shield
                                    size={20}
                                    className="absolute left-3 top-3 text-gray-500"
                                />

                                <input
                                    type="text"
                                    value={user?.role || ""}
                                    readOnly
                                    className="w-full border rounded-lg pl-11 pr-4 py-3 bg-gray-100 capitalize"
                                />

                            </div>

                        </div>

                        <div>

                            <label className="block font-semibold mb-2">
                                Avatar URL
                            </label>

                            <input
                                type="text"
                                name="avatar"
                                placeholder="https://example.com/avatar.jpg"
                                value={formData.avatar}
                                onChange={handleChange}
                                className="w-full border rounded-lg px-4 py-3"
                            />

                        </div>

                        {formData.avatar && (

                            <div className="flex justify-center">

                                <img
                                    src={formData.avatar}
                                    alt="Avatar"
                                    className="w-32 h-32 rounded-full object-cover border"
                                    onError={(e) => {
                                        e.target.style.display = "none";
                                    }}
                                />

                            </div>

                        )}

                        <button
                            type="submit"
                            disabled={saving}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold flex justify-center items-center gap-2 disabled:bg-gray-400"
                        >

                            <Save size={20} />

                            {saving
                                ? "Saving..."
                                : "Update Profile"}

                        </button>

                    </form>

                    <hr className="my-8" />

                    <button
                        onClick={handleDelete}
                        className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold flex justify-center items-center gap-2"
                    >

                        <Trash2 size={20} />

                        Delete Account

                    </button>

                </div>

            </div>

        </>

    );

};

export default Profile;