import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import useAuth from "../hooks/useAuth";

const Login = () => {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            setLoading(true);

            const data = await loginUser(formData);

            login(data.token, data.user);

            navigate("/");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Login Failed."
            );

        } finally {

            setLoading(false);

        }

    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white border rounded-lg shadow-md p-6 space-y-4"
            >
                <h1 className="text-2xl font-bold text-center">
                    Login
                </h1>

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    autoComplete="email"
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full border rounded px-3 py-2"
                    required
                />

                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    autoComplete="current-password"
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full border rounded px-3 py-2"
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indi   go-600 text-white py-3 rounded-lg disabled:bg-gray-400"
                >
                    {loading ? "Logging In..." : "Login"}
                </button>

                <p className="text-center">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-blue-600 hover:underline"
                    >
                        Register
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Login;