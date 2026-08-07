import { useSearchParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";

const Home = () => {

    const [searchParams] = useSearchParams();

    const search = searchParams.get("search") || "";

    return (

        <div className="min-h-screen bg-gray-100">

            <Navbar />

            <div className="max-w-7xl mx-auto px-5 py-8">

                <ProductList search={search} />

            </div>

        </div>

    );

};

export default Home;