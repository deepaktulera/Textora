import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import CartItem from "../components/CartItem";

import { getCart } from "../services/cartService";
import { placeOrder } from "../services/orderService";

const ShoppingCart = () => {

    const navigate = useNavigate();

    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const [placingOrder, setPlacingOrder] = useState(false);

    async function fetchCart() {

        try {

            const response = await getCart();

            setCart(response.cart || []);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        fetchCart();

    }, []);

    async function handleCheckout() {

        try {

            setPlacingOrder(true);

            await placeOrder();

            alert("Order placed successfully.");

            navigate("/orders");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to place order."
            );

        } finally {

            setPlacingOrder(false);

        }

    }

    const total = cart.reduce(
        (sum, item) => sum + item.price,
        0
    );

    if (loading) {

        return (
            <>
                <Navbar />

                <div className="flex justify-center items-center min-h-[70vh]">
                    Loading Cart...
                </div>
            </>
        );

    }

    return (

        <>
            <Navbar />

            <div className="max-w-7xl mx-auto p-6">

                <h1 className="text-4xl font-bold mb-8">
                    Shopping Cart
                </h1>

                {cart.length === 0 ? (

                    <div className="bg-white rounded-xl shadow p-12 text-center">

                        <h2 className="text-2xl font-semibold">
                            Your Cart is Empty
                        </h2>

                    </div>

                ) : (

                    <>
                        <div className="space-y-6">

                            {cart.map((item) => (

                                <CartItem
                                    key={item._id}
                                    item={item}
                                    fetchCart={fetchCart}
                                />

                            ))}

                        </div>

                        <div className="mt-10 bg-white rounded-xl shadow p-6 flex justify-between items-center">

                            <div>

                                <h2 className="text-3xl font-bold">
                                    ₹{total}
                                </h2>

                                <p className="text-gray-500">
                                    Total Amount
                                </p>

                            </div>

                            <button
                                onClick={handleCheckout}
                                disabled={placingOrder}
                                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg"
                            >
                                {placingOrder
                                    ? "Placing..."
                                    : "Place Order"}
                            </button>

                        </div>

                    </>

                )}

            </div>

        </>

    );

};

export default ShoppingCart;