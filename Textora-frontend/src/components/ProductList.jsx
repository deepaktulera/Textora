import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "./ProductCard";
import { getProducts } from "../services/productService";

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [searchParams] = useSearchParams();
    const search = searchParams.get("search") || "";

    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await getProducts();

                const data = response.products || [];

                setProducts(data);

                if (search.trim()) {
                    const filtered = data.filter((product) => {
                        const keyword = search.toLowerCase();

                        return (
                            product.productName
                                ?.toLowerCase()
                                .includes(keyword) ||
                            product.description
                                ?.toLowerCase()
                                .includes(keyword) ||
                            product.category
                                ?.join(" ")
                                .toLowerCase()
                                .includes(keyword) ||
                            product.fabricType
                                ?.join(" ")
                                .toLowerCase()
                                .includes(keyword)
                        );
                    });

                    setFilteredProducts(filtered);
                } else {
                    setFilteredProducts(data);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, [search]);

    if (loading) {
        return (
            <div className="text-center py-20">
                Loading Products...
            </div>
        );
    }

    if (filteredProducts.length === 0) {
        return (
            <div className="text-center py-20 text-gray-500">
                No Products Found
            </div>
        );
    }

    return (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => (
                <ProductCard
                    key={product._id}
                    data={product}
                />
            ))}
        </div>
    );
};

export default ProductList;