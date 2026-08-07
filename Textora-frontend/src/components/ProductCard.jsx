import { Link } from "react-router-dom";
import { deleteProduct } from "../services/productService";

const ProductCard = ({
    data,
    isOwner = false,
    onDelete,
}) => {

    async function handleDelete() {

        const confirmDelete = window.confirm(
            "Delete this product?"
        );

        if (!confirmDelete) return;

        try {

            await deleteProduct(data._id);

            alert("Product deleted successfully.");

            if (onDelete) {
                onDelete(data._id);
            }

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Unable to delete product."
            );

        }

    }

    return (

        <div className="bg-white rounded-xl shadow hover:shadow-xl transition duration-300 overflow-hidden">

            <img
                src={
                    data.images?.length
                        ? data.images[0]
                        : "https://placehold.co/600x600?text=No+Image"
                }
                alt={data.productName}
                className="w-full h-64 object-cover"
            />

            <div className="p-4 space-y-3">

                <h2 className="text-lg font-semibold line-clamp-1">
                    {data.productName}
                </h2>

                <p className="text-gray-500 text-sm">
                    {data.category.join(", ")}
                </p>

                <div className="flex justify-between">

                    <span className="font-bold text-xl text-green-600">
                        ₹{data.price}
                    </span>

                    <span className="text-sm">
                        {data.stock} pcs
                    </span>

                </div>

                {isOwner ? (

                    <div className="flex gap-2">

                        <Link
                            to={`/supplier/edit-product/${data._id}`}
                            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white text-center py-2 rounded-lg"
                        >
                            Edit
                        </Link>

                        <button
                            onClick={handleDelete}
                            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
                        >
                            Delete
                        </button>

                    </div>

                ) : (

                    <Link
                        to={`/product/${data._id}`}
                        className="block bg-indigo-600 hover:bg-indigo-700 text-white text-center py-2 rounded-lg"
                    >
                        View Details
                    </Link>

                )}

            </div>

        </div>

    );
};

export default ProductCard;