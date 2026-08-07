import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { addProduct } from "../services/productService";

const AddProduct = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        productName: "",
        description: "",
        category: "",
        fabricType: "",
        price: "",
        minimumOrderQuantity: "",
        stock: "",
        colors: "",
        sizes: "",
    });

    const [images, setImages] = useState([]);

    const [loading, setLoading] = useState(false);

    // Handle Input Change
    function handleChange(e) {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

    }

    // Handle Image Selection
    function handleImageChange(e) {

        setImages([...e.target.files]);

    }

    // Submit Product
    async function handleSubmit(e) {

        e.preventDefault();

        setLoading(true);

        try {

            const payload = new FormData();

            payload.append("productName", formData.productName);
            payload.append("description", formData.description);
            payload.append("price", formData.price);
            payload.append(
                "minimumOrderQuantity",
                formData.minimumOrderQuantity
            );
            payload.append("stock", formData.stock);

            payload.append("category", formData.category);
            payload.append("fabricType", formData.fabricType);

            formData.colors
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean)
                .forEach((color) => {
                    payload.append("colors", color);
                });

            formData.sizes
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean)
                .forEach((size) => {
                    payload.append("sizes", size);
                });

            images.forEach((image) => {
                payload.append("images", image);
            });

            await addProduct(payload);

            alert("Product Added Successfully");

            navigate("/supplier/my-products");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Unable to add product."
            );

        } finally {

            setLoading(false);

        }

    }

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 py-10">

                <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

                    <h1 className="text-3xl font-bold mb-8">
                        Add New Product
                    </h1>

                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 md:grid-cols-2 gap-5"
                    >

                        <input
                            type="text"
                            name="productName"
                            placeholder="Product Name"
                            value={formData.productName}
                            onChange={handleChange}
                            className="border rounded-lg p-3"
                            required
                        />

                        <input
                            type="number"
                            name="price"
                            placeholder="Price"
                            value={formData.price}
                            onChange={handleChange}
                            className="border rounded-lg p-3"
                            required
                        />

                        <textarea
                            name="description"
                            rows="4"
                            placeholder="Description"
                            value={formData.description}
                            onChange={handleChange}
                            className="border rounded-lg p-3 md:col-span-2"
                            required
                        />

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="border rounded-lg p-3"
                            required
                        >
                            <option value="">Select Category</option>
                            <option value="T-Shirt">T-Shirt</option>
                            <option value="Shirt">Shirt</option>
                            <option value="Jeans">Jeans</option>
                            <option value="Hoodie">Hoodie</option>
                            <option value="Jacket">Jacket</option>
                            <option value="Kurta">Kurta</option>
                        </select>

                        <select
                            name="fabricType"
                            value={formData.fabricType}
                            onChange={handleChange}
                            className="border rounded-lg p-3"
                            required
                        >
                            <option value="">Select Fabric</option>
                            <option value="Cotton">Cotton</option>
                            <option value="Denim">Denim</option>
                            <option value="Silk">Silk</option>
                            <option value="Polyester">Polyester</option>
                            <option value="Linen">Linen</option>
                        </select>

                        <input
                            type="number"
                            name="minimumOrderQuantity"
                            placeholder="Minimum Order Quantity"
                            value={formData.minimumOrderQuantity}
                            onChange={handleChange}
                            className="border rounded-lg p-3"
                            required
                        />

                        <input
                            type="number"
                            name="stock"
                            placeholder="Stock"
                            value={formData.stock}
                            onChange={handleChange}
                            className="border rounded-lg p-3"
                            required
                        />

                        <input
                            type="text"
                            name="colors"
                            placeholder="Colors (Red, Blue, Black)"
                            value={formData.colors}
                            onChange={handleChange}
                            className="border rounded-lg p-3"
                        />

                        <select
                            name="fabricType"
                            value={formData.fabricType}
                            onChange={handleChange}
                            className="border rounded-lg p-3"
                            required
                        >
                            <option value="">Select Size</option>
                            <option value="Cotton">S</option>
                            <option value="Denim">M</option>
                            <option value="Silk">L</option>
                            <option value="Silk">XL</option>
                        </select>

                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleImageChange}
                            className="border rounded-lg p-3 md:col-span-2"
                        />

                        {images.length > 0 && (
                            <div className="md:col-span-2">

                                <p className="font-semibold mb-3">
                                    Selected Images
                                </p>

                                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">

                                    {images.map((image, index) => (

                                        <img
                                            key={index}
                                            src={URL.createObjectURL(image)}
                                            alt="Preview"
                                            className="h-28 w-full rounded-lg object-cover border"
                                        />

                                    ))}

                                </div>

                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="md:col-span-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition disabled:bg-gray-400"
                        >
                            {loading
                                ? "Adding Product..."
                                : "Add Product"}
                        </button>

                    </form>

                </div>

            </div>
        </>
    );
};

export default AddProduct;