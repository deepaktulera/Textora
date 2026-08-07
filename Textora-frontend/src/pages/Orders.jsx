import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import { getOrders } from "../services/orderService";

const Orders = () => {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function fetchOrders() {

            try {

                const response = await getOrders();

                setOrders(response.orders);

            } catch (error) {

                console.log(error);

            } finally {

                setLoading(false);

            }

        }

        fetchOrders();

    }, []);

    if (loading) {

        return (
            <>
                <Navbar />

                <div className="flex justify-center items-center min-h-[70vh]">
                    Loading Orders...
                </div>
            </>
        );

    }

    return (

        <>
            <Navbar />

            <div className="max-w-7xl mx-auto px-5 py-10">

                <h1 className="text-3xl font-bold mb-8">
                    My Orders
                </h1>

                {orders.length === 0 ? (

                    <div className="bg-white rounded-xl shadow p-8 text-center">
                        No Orders Found
                    </div>

                ) : (

                    <div className="space-y-6">

                        {orders.map((order) => (

                            <div
                                key={order._id}
                                className="bg-white rounded-xl shadow p-6"
                            >

                                <div className="flex justify-between mb-4">

                                    <h2 className="font-bold">
                                        Order #{order._id.slice(-6)}
                                    </h2>

                                    <span className="font-semibold text-indigo-600">
                                        {order.status}
                                    </span>

                                </div>

                                <div className="space-y-2">

                                    {order.products.map((item) => (

                                        <div
                                            key={item.product._id}
                                            className="flex justify-between"
                                        >

                                            <span>
                                                {item.product.productName}
                                            </span>

                                            <span>
                                                {item.quantity} × ₹
                                                {item.product.price}
                                            </span>

                                        </div>

                                    ))}

                                </div>

                                <div className="border-t mt-4 pt-4 flex justify-between font-bold">

                                    <span>Total</span>

                                    <span>
                                        ₹{order.totalAmount}
                                    </span>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </>

    );

};

export default Orders;