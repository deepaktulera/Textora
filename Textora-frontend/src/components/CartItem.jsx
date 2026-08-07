import { removeFromCart, updateCart } from "../services/cartService";

const CartItem = ({ item, fetchCart }) => {

    async function increaseQuantity() {

        try {

            const newQuantity =
                item.quantity +
                item.productId.minimumOrderQuantity;

            if (newQuantity > item.productId.stock) {

                alert("Not enough stock.");

                return;

            }

            await updateCart(
                item.productId._id,
                newQuantity
            );

            fetchCart();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to update cart."
            );

        }

    }

    async function decreaseQuantity() {

        try {

            if (
                item.quantity <=
                item.productId.minimumOrderQuantity
            ) {
                return;
            }

            const newQuantity =
                item.quantity -
                item.productId.minimumOrderQuantity;

            await updateCart(
                item.productId._id,
                newQuantity
            );

            fetchCart();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to update cart."
            );

        }

    }

    async function removeItem() {

        try {

            await removeFromCart(item.productId._id);

            fetchCart();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to remove item."
            );

        }

    }
    if (!item.productId) {
        return (
            <div className="bg-white rounded-xl shadow p-5 flex justify-between items-center">
                <div>
                    <h2 className="text-lg font-semibold text-red-500">
                        Product no longer exists
                    </h2>
                    <p className="text-gray-500">
                        Remove this item from your cart.
                    </p>
                </div>

                <button
                    onClick={removeItem}
                    className="bg-red-500 text-white px-4 py-2 rounded"
                >
                    Remove
                </button>
            </div>
        );
    }

    return (

        <div className="bg-white rounded-xl shadow p-5 flex flex-col md:flex-row gap-6 items-center">

            <img
                src={
                    item.productId?.images?.length
                        ? item.productId.images[0]
                        : "https://placehold.co/250x250?text=No+Image"
                }
                alt={item.productId?.productName || "Product"}
                className="w-40 h-40 rounded-lg object-cover"
            />

            <div className="flex-1">

                <h2 className="text-2xl font-semibold">
                    {item.productId.productName}
                </h2>

                <p className="text-gray-500 mt-2">
                    MOQ : {item.productId.minimumOrderQuantity}
                </p>

                <p className="text-gray-500">
                    Stock : {item.productId.stock}
                </p>

                <p className="mt-2 text-green-600 font-bold text-xl">
                    ₹{item.productId.price}
                </p>

            </div>

            <div className="flex items-center gap-3">

                <button
                    onClick={decreaseQuantity}
                    className="bg-gray-200 w-10 h-10 rounded"
                >
                    -
                </button>

                <span className="font-bold text-lg">
                    {item.quantity}
                </span>

                <button
                    onClick={increaseQuantity}
                    className="bg-gray-200 w-10 h-10 rounded"
                >
                    +
                </button>

            </div>

            <div className="text-right">

                <h3 className="font-bold text-2xl">
                    ₹{item.price}
                </h3>

                <button
                    onClick={removeItem}
                    className="mt-4 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
                >
                    Remove
                </button>

            </div>

        </div>

    );

};

export default CartItem;