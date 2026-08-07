import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ShoppingCart, Minus, Plus } from "lucide-react";

import { getProduct } from "../services/productService";
import { addToCart } from "../services/cartService";

import Navbar from "../components/Navbar";
import useAuth from "../hooks/useAuth";

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [adding, setAdding] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState("");

    useEffect(() => {
        async function fetchProduct() {
            try {
                setLoading(true);

                const response = await getProduct(id);

                const fetchedProduct = response.product;

                setProduct(fetchedProduct);

                setQuantity(
                    Number(fetchedProduct.minimumOrderQuantity) || 1
                );

                if (fetchedProduct.images?.length > 0) {
                    setSelectedImage(fetchedProduct.images[0]);
                }
            } catch (error) {
                console.log(error);
                setProduct(null);
            } finally {
                setLoading(false);
            }
        }

        fetchProduct();
    }, [id]);

    // Increase Quantity
    function increaseQuantity() {
        if (!product) return;

        if (quantity < product.stock) {
            setQuantity((prev) => prev + 1);
        }
    }

    // Decrease Quantity
    function decreaseQuantity() {
        if (!product) return;

        const minimum =
            Number(product.minimumOrderQuantity) || 1;

        if (quantity > minimum) {
            setQuantity((prev) => prev - 1);
        }
    }

    // Handle Quantity
    function handleQuantityChange(e) {
        const value = Number(e.target.value);

        if (Number.isNaN(value)) {
            return;
        }

        setQuantity(value);
    }

    // Add Product To Cart
    async function handleAddToCart() {
        const minimum =
            Number(product.minimumOrderQuantity) || 1;

        if (quantity < minimum) {
            alert(
                `Minimum order quantity is ${minimum}.`
            );
            return;
        }

        if (quantity > product.stock) {
            alert(
                `Only ${product.stock} items are available.`
            );
            return;
        }

        try {
            setAdding(true);

            await addToCart({
                productId: product._id,
                quantity,
            });

            alert("Product added to cart.");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to add product."
            );
        } finally {
            setAdding(false);
        }
    }

    // Buy Now
    async function handleBuyNow() {
        const minimum =
            Number(product.minimumOrderQuantity) || 1;

        if (quantity < minimum) {
            alert(
                `Minimum order quantity is ${minimum}.`
            );
            return;
        }

        if (quantity > product.stock) {
            alert(
                `Only ${product.stock} items are available.`
            );
            return;
        }

        try {
            setAdding(true);

            await addToCart({
                productId: product._id,
                quantity,
            });

            navigate("/cart");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to continue."
            );
        } finally {
            setAdding(false);
        }
    }

    if (loading) {
        return (
            <>
                <Navbar />

                <div className="min-h-[70vh] flex justify-center items-center">
                    <div className="text-lg font-semibold">
                        Loading product...
                    </div>
                </div>
            </>
        );
    }

    if (!product) {
        return (
            <>
                <Navbar />

                <div className="min-h-[70vh] flex flex-col justify-center items-center gap-4">
                    <h2 className="text-2xl font-bold">
                        Product not found.
                    </h2>

                    <button
                        onClick={() => navigate("/")}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg"
                    >
                        Back To Products
                    </button>
                </div>
            </>
        );
    }

    const minimumOrderQuantity =
        Number(product.minimumOrderQuantity) || 1;

    const isOutOfStock = product.stock <= 0;

    return (
        <>
            <Navbar />

            <div className="max-w-7xl mx-auto px-5 py-10">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                    <div>

                        <img
                            src={
                                selectedImage ||
                                "https://placehold.co/700x700?text=No+Image"
                            }
                            alt={product.productName}
                            className="w-full h-[500px] rounded-xl shadow object-cover"
                        />

                        {product.images?.length > 1 && (
                            <div className="grid grid-cols-5 gap-3 mt-4">

                                {product.images.map(
                                    (image, index) => (
                                        <button
                                            type="button"
                                            key={`${image}-${index}`}
                                            onClick={() =>
                                                setSelectedImage(
                                                    image
                                                )
                                            }
                                            className={`border-2 rounded-lg overflow-hidden ${
                                                selectedImage ===
                                                image
                                                    ? "border-indigo-600"
                                                    : "border-gray-200"
                                            }`}
                                        >
                                            <img
                                                src={image}
                                                alt={`${product.productName} ${index + 1}`}
                                                className="w-full h-20 object-cover"
                                            />
                                        </button>
                                    )
                                )}

                            </div>
                        )}

                    </div>

                    <div className="space-y-6">

                        <div>
                            <h1 className="text-4xl font-bold">
                                {product.productName}
                            </h1>

                            <p className="text-gray-600 mt-4">
                                {product.description}
                            </p>
                        </div>

                        {product.category?.length > 0 && (
                            <div>
                                <h2 className="font-semibold mb-2">
                                    Category
                                </h2>

                                <div className="flex gap-2 flex-wrap">
                                    {product.category.map(
                                        (item) => (
                                            <span
                                                key={item}
                                                className="bg-gray-100 px-3 py-1 rounded-full"
                                            >
                                                {item}
                                            </span>
                                        )
                                    )}
                                </div>
                            </div>
                        )}

                        {product.fabricType?.length > 0 && (
                            <div>
                                <h2 className="font-semibold mb-2">
                                    Fabric
                                </h2>

                                <div className="flex gap-2 flex-wrap">
                                    {product.fabricType.map(
                                        (item) => (
                                            <span
                                                key={item}
                                                className="border px-3 py-1 rounded-lg"
                                            >
                                                {item}
                                            </span>
                                        )
                                    )}
                                </div>
                            </div>
                        )}

                        {product.colors?.length > 0 && (
                            <div>
                                <h2 className="font-semibold mb-2">
                                    Available Colors
                                </h2>

                                <div className="flex gap-2 flex-wrap">
                                    {product.colors.map(
                                        (item) => (
                                            <span
                                                key={item}
                                                className="border rounded-full px-4 py-1"
                                            >
                                                {item}
                                            </span>
                                        )
                                    )}
                                </div>
                            </div>
                        )}

                        {product.sizes?.length > 0 && (
                            <div>
                                <h2 className="font-semibold mb-2">
                                    Available Sizes
                                </h2>

                                <div className="flex gap-2 flex-wrap">
                                    {product.sizes.map(
                                        (item) => (
                                            <span
                                                key={item}
                                                className="border rounded-lg px-4 py-2"
                                            >
                                                {item}
                                            </span>
                                        )
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="border-t border-b py-5 space-y-2">

                            <h2 className="text-3xl text-green-600 font-bold">
                                ₹{product.price}
                            </h2>

                            <p>
                                Stock:{" "}
                                <span
                                    className={
                                        isOutOfStock
                                            ? "font-semibold text-red-500"
                                            : "font-semibold text-green-600"
                                    }
                                >
                                    {isOutOfStock
                                        ? "Out of Stock"
                                        : product.stock}
                                </span>
                            </p>

                            <p>
                                Minimum Order Quantity:{" "}
                                <span className="font-semibold">
                                    {minimumOrderQuantity}
                                </span>
                            </p>

                        </div>

                        {product.supplier && (
                            <div className="bg-gray-50 rounded-lg p-4">

                                <h2 className="font-semibold mb-2">
                                    Supplier
                                </h2>

                                <p>
                                    {product.supplier.fullName}
                                </p>

                                <p className="text-sm text-gray-500">
                                    {product.supplier.email}
                                </p>

                            </div>
                        )}

                        {user?.role === "buyer" && (
                            <div className="space-y-4">

                                {!isOutOfStock && (
                                    <>
                                        <div>

                                            <label className="font-semibold block mb-2">
                                                Quantity
                                            </label>

                                            <div className="flex items-center gap-2">

                                                <button
                                                    type="button"
                                                    onClick={
                                                        decreaseQuantity
                                                    }
                                                    disabled={
                                                        quantity <=
                                                        minimumOrderQuantity
                                                    }
                                                    className="border rounded-lg p-2 disabled:opacity-40"
                                                >
                                                    <Minus
                                                        size={20}
                                                    />
                                                </button>

                                                <input
                                                    type="number"
                                                    min={
                                                        minimumOrderQuantity
                                                    }
                                                    max={
                                                        product.stock
                                                    }
                                                    value={
                                                        quantity
                                                    }
                                                    onChange={
                                                        handleQuantityChange
                                                    }
                                                    className="border rounded-lg px-4 py-2 w-24 text-center"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={
                                                        increaseQuantity
                                                    }
                                                    disabled={
                                                        quantity >=
                                                        product.stock
                                                    }
                                                    className="border rounded-lg p-2 disabled:opacity-40"
                                                >
                                                    <Plus
                                                        size={20}
                                                    />
                                                </button>

                                            </div>

                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                                            <button
                                                type="button"
                                                onClick={
                                                    handleAddToCart
                                                }
                                                disabled={adding}
                                                className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg disabled:bg-gray-400"
                                            >
                                                <ShoppingCart
                                                    size={20}
                                                />

                                                {adding
                                                    ? "Please Wait..."
                                                    : "Add To Cart"}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={
                                                    handleBuyNow
                                                }
                                                disabled={adding}
                                                className="bg-black hover:bg-gray-800 text-white py-3 rounded-lg disabled:bg-gray-400"
                                            >
                                                Buy Now
                                            </button>

                                        </div>
                                    </>
                                )}

                                {isOutOfStock && (
                                    <button
                                        type="button"
                                        disabled
                                        className="w-full bg-gray-400 text-white py-3 rounded-lg"
                                    >
                                        Out of Stock
                                    </button>
                                )}

                            </div>
                        )}

                    </div>

                </div>

            </div>
        </>
    );
};

export default ProductDetails;