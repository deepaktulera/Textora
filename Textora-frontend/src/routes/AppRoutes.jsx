import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ProductDetails from "../pages/ProductDetails";
import ShoppingCart from "../pages/ShoppingCart";
import Orders from "../pages/Orders";
import Profile from "../pages/Profile";

import SupplierDashboard from "../pages/SupplierDashboard";
import AddProduct from "../pages/AddProduct";
import EditProduct from "../pages/EditProduct";
import MyProducts from "../pages/MyProducts";

import ProtectedRoute from "./ProtectedRoute";
import useAuth from "../hooks/useAuth";
import Checkout from "../pages/Checkout";

function SupplierRoute({ children }) {

    const { user } = useAuth();

    if (user?.role !== "supplier") {
        return <Navigate to="/" replace />;
    }

    return children;

}

function BuyerRoute({ children }) {

    const { user } = useAuth();

    if (user?.role !== "buyer") {
        return <Navigate to="/" replace />;
    }

    return children;

}

export default function AppRoutes() {

    return (

        <Routes>

            {/* Public Routes */}

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            {/* Protected Routes */}

            <Route element={<ProtectedRoute />}>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/product/:id"
                    element={<ProductDetails />}
                />

                <Route
                    path="/profile"
                    element={<Profile />}
                />

                <Route
                    path="/orders"
                    element={<Orders />}
                />

                {/* Buyer Routes */}

                <Route
                    path="/cart"
                    element={
                        <BuyerRoute>
                            <ShoppingCart />
                        </BuyerRoute>
                    }
                />

                <Route
                    path="/checkout"
                    element={
                        <BuyerRoute>
                            <Checkout />
                        </BuyerRoute>
                    }
                />

                {/* Supplier Routes */}

                <Route
                    path="/supplier/dashboard"
                    element={
                        <SupplierRoute>
                            <SupplierDashboard />
                        </SupplierRoute>
                    }
                />

                <Route
                    path="/supplier/add-product"
                    element={
                        <SupplierRoute>
                            <AddProduct />
                        </SupplierRoute>
                    }
                />

                <Route
                    path="/supplier/edit-product/:id"
                    element={
                        <SupplierRoute>
                            <EditProduct />
                        </SupplierRoute>
                    }
                />

                <Route
                    path="/supplier/my-products"
                    element={
                        <SupplierRoute>
                            <MyProducts />
                        </SupplierRoute>
                    }
                />

            </Route>

            {/* 404 */}

            <Route
                path="*"
                element={
                    <div className="flex items-center justify-center min-h-screen text-3xl font-bold">
                        404 | Page Not Found
                    </div>
                }
            />

        </Routes>

    );

}