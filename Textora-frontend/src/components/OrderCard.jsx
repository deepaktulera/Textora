const OrderCard = ({ order }) => {

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <div className="flex justify-between">

                <div>

                    <h2 className="font-bold text-xl">
                        Order #{order._id.slice(-6)}
                    </h2>

                    <p className="text-gray-500">
                        Buyer : {order.buyer.fullName}
                    </p>

                </div>

                <span className="font-semibold text-indigo-600">
                    {order.status}
                </span>

            </div>

            <div className="mt-5 space-y-3">

                {order.products.map((item) => (

                    <div
                        key={item.product._id}
                        className="flex justify-between"
                    >

                        <span>
                            {item.product.productName}
                        </span>

                        <span>
                            {item.quantity}
                        </span>

                    </div>

                ))}

            </div>

            <div className="border-t mt-5 pt-4 text-right font-bold text-xl">

                ₹{order.totalAmount}

            </div>

        </div>

    );

};

export default OrderCard;