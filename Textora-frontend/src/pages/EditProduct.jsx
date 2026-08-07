import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    getProduct,
    updateProduct,
} from "../services/productService";

const EditProduct = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        productName: "",
        description: "",
        price: "",
        stock: "",
    });

    useEffect(() => {

        async function fetchProduct() {

            const response = await getProduct(id);

            setFormData({
                productName: response.product.productName,
                description: response.product.description,
                price: response.product.price,
                stock: response.product.stock,
            });

        }

        fetchProduct();

    }, [id]);

    function handleChange(e) {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        await updateProduct(id, formData);

        alert("Product Updated Successfully");

        navigate("/supplier/my-products");

    }

    return (

        <div className="max-w-3xl mx-auto mt-10 bg-white shadow rounded-xl p-8">

            <h1 className="text-3xl font-bold mb-8">
                Edit Product
            </h1>

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >

                <input
                    name="productName"
                    value={formData.productName}
                    onChange={handleChange}
                    className="border w-full rounded p-3"
                />

                <textarea
                    name="description"
                    rows={5}
                    value={formData.description}
                    onChange={handleChange}
                    className="border w-full rounded p-3"
                />

                <input
                    name="price"
                    type="number"
                    value={formData.price}
                    onChange={handleChange}
                    className="border w-full rounded p-3"
                />

                <input
                    name="stock"
                    type="number"
                    value={formData.stock}
                    onChange={handleChange}
                    className="border w-full rounded p-3"
                />

                <button
                    className="bg-indigo-600 text-white w-full py-3 rounded-lg"
                >
                    Update Product
                </button>

            </form>

        </div>

    );

};

export default EditProduct;