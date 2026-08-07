import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../services/productService";
import useAuth from "../hooks/useAuth";

const MyProducts = () => {

    const { user } = useAuth();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function fetchProducts() {

            try {

                const response = await getAllProducts();

                const myProducts = response.products.filter(
                    (item) => item.supplier?._id === user?.id
                );

                setProducts(myProducts);

            } catch (error) {

                console.log(error);

            } finally {

                setLoading(false);

            }

        }

        if (user) {
            fetchProducts();
        }

    }, [user]);

    if (loading) {
        return <div className="text-center mt-20">Loading...</div>;
    }

    return (
        <>
            <Navbar />

            <div className="max-w-7xl mx-auto p-6">

                <h1 className="text-4xl font-bold mb-8">
                    My Products
                </h1>

                {products.length === 0 ? (

                    <div className="text-center text-gray-500 py-20">
                        No Products Found
                    </div>

                ) : (

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                        {products.map((product) => (

                            <ProductCard
                                key={product._id}
                                data={product}
                                isOwner={true}
                                onDelete={(id) =>
                                    setProducts(products.filter((p) => p._id !== id))
                                }
                            />

                        ))}

                    </div>

                )}

            </div>
        </>
    );

};

export default MyProducts;