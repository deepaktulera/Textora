import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import { getCart } from "../services/cartService";
import { placeOrder } from "../services/orderService";

const Checkout = () => {
    const navigate = useNavigate();

    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const [placingOrder, setPlacingOrder] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        company: "",
        gst: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        paymentMethod: "COD",
    });

    useEffect(() => {
        fetchCart();
    }, []);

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

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (
            !formData.fullName ||
            !formData.phone ||
            !formData.address ||
            !formData.city ||
            !formData.state ||
            !formData.pincode
        ) {
            return alert("Please fill all required fields.");
        }

        try {
            setPlacingOrder(true);

            await placeOrder(formData);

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
                <div className="flex justify-center items-center min-h-screen">
                    Loading...
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <div className="max-w-7xl mx-auto p-6 grid lg:grid-cols-3 gap-8">

                <div className="lg:col-span-2 bg-white shadow rounded-xl p-6">

                    <h1 className="text-3xl font-bold mb-6">
                        Checkout
                    </h1>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-4"
                    >
                        <input
                            name="fullName"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="border rounded w-full p-3"
                        />

                        <input
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            className="border rounded w-full p-3"
                        />

                        <input
                            name="company"
                            placeholder="Company Name"
                            value={formData.company}
                            onChange={handleChange}
                            className="border rounded w-full p-3"
                        />

                        <input
                            name="gst"
                            placeholder="GST Number (Optional)"
                            value={formData.gst}
                            onChange={handleChange}
                            className="border rounded w-full p-3"
                        />

                        <textarea
                            rows="4"
                            name="address"
                            placeholder="Shipping Address"
                            value={formData.address}
                            onChange={handleChange}
                            className="border rounded w-full p-3"
                        />

                        <div className="grid md:grid-cols-3 gap-4">

                            <input
                                name="city"
                                placeholder="City"
                                value={formData.city}
                                onChange={handleChange}
                                className="border rounded p-3"
                            />

                            <input
                                name="state"
                                placeholder="State"
                                value={formData.state}
                                onChange={handleChange}
                                className="border rounded p-3"
                            />

                            <input
                                name="pincode"
                                placeholder="Pincode"
                                value={formData.pincode}
                                onChange={handleChange}
                                className="border rounded p-3"
                            />

                        </div>

                        <div>
                            <h2 className="font-semibold mb-2">
                                Payment Method
                            </h2>

                            <label className="flex gap-2 items-center">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="COD"
                                    checked={
                                        formData.paymentMethod ===
                                        "COD"
                                    }
                                    onChange={handleChange}
                                />
                                Cash On Delivery
                            </label>

                            <label className="flex gap-2 items-center mt-2">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="BANK"
                                    checked={
                                        formData.paymentMethod ===
                                        "BANK"
                                    }
                                    onChange={handleChange}
                                />
                                Bank Transfer
                            </label>
                        </div>

                        <button
                            disabled={placingOrder}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg"
                        >
                            {placingOrder
                                ? "Placing Order..."
                                : "Place Order"}
                        </button>
                    </form>
                </div>

                <div className="bg-white shadow rounded-xl p-6 h-fit">

                    <h2 className="text-2xl font-bold mb-5">
                        Order Summary
                    </h2>

                    <div className="space-y-4">

                        {cart.map((item) => (
                            <div
                                key={item._id}
                                className="flex justify-between"
                            >
                                <div>
                                    <p className="font-medium">
                                        {
                                            item.productId
                                                ?.productName
                                        }
                                    </p>

                                    <p className="text-gray-500 text-sm">
                                        Qty : {item.quantity}
                                    </p>
                                </div>

                                <p>₹{item.price}</p>
                            </div>
                        ))}

                    </div>

                    <hr className="my-5" />

                    <div className="flex justify-between font-bold text-xl">
                        <span>Total</span>
                        <span>₹{total}</span>
                    </div>

                </div>

            </div>
        </>
    );
};

export default Checkout;