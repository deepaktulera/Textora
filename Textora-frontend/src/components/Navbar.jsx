import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
    ShoppingCart,
    User,
    LogOut,
    Package,
    Home,
    Menu,
    X,
    Search,
    ClipboardList,
} from "lucide-react";

import useAuth from "../hooks/useAuth";

const Navbar = () => {

    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const [search, setSearch] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);

    // Logout
    function handleLogout() {

        logout();

        navigate("/login");

    }

    // Search
    function handleSearch(e) {

        if (e.key === "Enter") {

            const value = search.trim();

            navigate(
                value
                    ? `/?search=${encodeURIComponent(value)}`
                    : "/"
            );

        }

    }

    return (

        <nav className="bg-white shadow sticky top-0 z-50">

            <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between gap-4">

                {/* Logo */}

                <Link
                    to="/"
                    className="text-3xl font-bold text-indigo-600"
                >
                    Texora
                </Link>

                {/* Search */}

                <div className="hidden md:flex items-center w-full max-w-xl relative">

                    <Search
                        size={18}
                        className="absolute left-3 text-gray-400"
                    />

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        onKeyDown={handleSearch}
                        className="w-full border rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                </div>

                {/* Desktop Menu */}

                <div className="hidden md:flex items-center gap-5">

                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                                ? "text-indigo-600 font-semibold"
                                : ""
                        }
                    >
                        <Home />
                    </NavLink>

                    {user?.role === "buyer" && (
                        <>
                            <NavLink
                                to="/cart"
                                className={({ isActive }) =>
                                    isActive
                                        ? "text-indigo-600"
                                        : ""
                                }
                            >
                                <ShoppingCart />
                            </NavLink>

                            <NavLink
                                to="/orders"
                                className={({ isActive }) =>
                                    isActive
                                        ? "text-indigo-600"
                                        : ""
                                }
                            >
                                <ClipboardList />
                            </NavLink>
                        </>
                    )}

                    {user?.role === "supplier" && (
                        <>
                            <NavLink
                                to="/supplier/dashboard"
                                className={({ isActive }) =>
                                    isActive
                                        ? "text-indigo-600"
                                        : ""
                                }
                            >
                                <Package />
                            </NavLink>

                            <NavLink
                                to="/orders"
                                className={({ isActive }) =>
                                    isActive
                                        ? "text-indigo-600"
                                        : ""
                                }
                            >
                                <ClipboardList />
                            </NavLink>
                        </>
                    )}

                    <NavLink
                        to="/profile"
                        className={({ isActive }) =>
                            isActive
                                ? "text-indigo-600"
                                : ""
                        }
                    >
                        <User />
                    </NavLink>

                    <button
                        onClick={handleLogout}
                        className="text-red-500 hover:text-red-600 transition"
                    >
                        <LogOut />
                    </button>

                </div>

                {/* Mobile Menu Button */}

                <button
                    className="md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X /> : <Menu />}
                </button>

            </div>

            {/* Mobile Search */}

            <div className="md:hidden px-5 pb-3">

                <input
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    onKeyDown={handleSearch}
                    className="w-full border rounded-lg px-4 py-2"
                />

            </div>

            {/* Mobile Menu */}

            {menuOpen && (

                <div className="md:hidden border-t bg-white flex flex-col">

                    <NavLink
                        to="/"
                        className="px-5 py-3"
                        onClick={() => setMenuOpen(false)}
                    >
                        Home
                    </NavLink>

                    {user?.role === "buyer" && (
                        <>
                            <NavLink
                                to="/cart"
                                className="px-5 py-3"
                                onClick={() => setMenuOpen(false)}
                            >
                                Cart
                            </NavLink>

                            <NavLink
                                to="/orders"
                                className="px-5 py-3"
                                onClick={() => setMenuOpen(false)}
                            >
                                Orders
                            </NavLink>
                        </>
                    )}

                    {user?.role === "supplier" && (
                        <>
                            <NavLink
                                to="/supplier/dashboard"
                                className="px-5 py-3"
                                onClick={() => setMenuOpen(false)}
                            >
                                Dashboard
                            </NavLink>

                            <NavLink
                                to="/supplier/my-products"
                                className="px-5 py-3"
                                onClick={() => setMenuOpen(false)}
                            >
                                My Products
                            </NavLink>

                            <NavLink
                                to="/supplier/add-product"
                                className="px-5 py-3"
                                onClick={() => setMenuOpen(false)}
                            >
                                Add Product
                            </NavLink>

                            <NavLink
                                to="/orders"
                                className="px-5 py-3"
                                onClick={() => setMenuOpen(false)}
                            >
                                Orders
                            </NavLink>
                        </>
                    )}

                    <NavLink
                        to="/profile"
                        className="px-5 py-3"
                        onClick={() => setMenuOpen(false)}
                    >
                        Profile
                    </NavLink>

                    <button
                        onClick={handleLogout}
                        className="text-left text-red-500 px-5 py-3"
                    >
                        Logout
                    </button>

                </div>

            )}

        </nav>

    );

};

export default Navbar;