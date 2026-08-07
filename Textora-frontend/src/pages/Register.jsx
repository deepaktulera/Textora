import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

const Register = () => {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "buyer",
    });

    function handleChange(e) {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

    }

    async function handleSubmit(e) {

        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        try {

            setLoading(true);

            const payload = {
                fullName: formData.fullName,
                email: formData.email,
                password: formData.password,
                role: formData.role,
            };

            await registerUser(payload);

            alert("Registration Successful");

            navigate("/login");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Registration Failed."
            );

        } finally {

            setLoading(false);

        }

    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 space-y-5"
            >

                <h1 className="text-3xl font-bold text-center">
                    Register
                </h1>

                <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full border rounded-lg p-3"
                    required
                />

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="w-full border rounded-lg p-3"
                    required
                />

                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    className="w-full border rounded-lg p-3"
                    required
                />

                <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm Password"
                    className="w-full border rounded-lg p-3"
                    required
                />

                <div className="flex gap-6">

                    <label className="flex items-center gap-2">

                        <input
                            type="radio"
                            name="role"
                            value="buyer"
                            checked={formData.role === "buyer"}
                            onChange={handleChange}
                        />

                        Buyer

                    </label>

                    <label className="flex items-center gap-2">

                        <input
                            type="radio"
                            name="role"
                            value="supplier"
                            checked={formData.role === "supplier"}
                            onChange={handleChange}
                        />

                        Supplier

                    </label>

                </div>

                <button
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg disabled:bg-gray-400"
                >
                    {loading ? "Registering..." : "Register"}
                </button>

                <p className="text-center">

                    Already have an account?{" "}

                    <Link
                        to="/login"
                        className="text-indigo-600"
                    >
                        Login
                    </Link>

                </p>

            </form>

        </div>
    );

};

export default Register;