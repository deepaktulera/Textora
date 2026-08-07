import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Navbar from "../components/Navbar";

const SupplierDashboard = () => {

    const { user } = useAuth();

    const cards = [
        {
            title: "Add Product",
            description: "Create and publish a new product.",
            path: "/supplier/add-product",
            color: "bg-indigo-500",
        },
        {
            title: "My Products",
            description: "Manage all your listed products.",
            path: "/supplier/my-products",
            color: "bg-green-500",
        },
        {
            title: "Orders",
            description: "View customer orders.",
            path: "/orders",
            color: "bg-orange-500",
        },
        {
            title: "Profile",
            description: "Update your profile.",
            path: "/profile",
            color: "bg-purple-500",
        },
    ];

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100">

                <div className="max-w-7xl mx-auto p-8">

                    <h1 className="text-4xl font-bold">
                        Supplier Dashboard
                    </h1>

                    <p className="text-gray-500 mt-2 mb-10">
                        Welcome back, {user?.fullName}
                    </p>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                        {cards.map((card) => (

                            <Link
                                key={card.title}
                                to={card.path}
                                className="bg-white rounded-xl shadow hover:shadow-xl transition p-6"
                            >

                                <div
                                    className={`w-12 h-12 rounded-lg ${card.color} mb-4`}
                                />

                                <h2 className="text-xl font-semibold">
                                    {card.title}
                                </h2>

                                <p className="text-gray-500 mt-2">
                                    {card.description}
                                </p>

                            </Link>

                        ))}

                    </div>

                </div>

            </div>
        </>
    );

};

export default SupplierDashboard;