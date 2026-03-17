import { useProducts } from "../hooks/userProducts";
import ProductGrid from "../components/ProductGrid";
import CategoryFilter from "../components/CategoryFilter";
import { useState } from "react";

const Home = () => {
    const { products, loading, error } = useProducts();
    const [category, setCategory] = useState("all")
    const [search, setSearch] = useState("");

    const filteredProducts = products.filter((product) => 
        category === "all" ? true
        : product.category === category
    )
    .filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="text-center py-20
        bg-white/30
        dark:bg-white/10
        border
        border-white/20
        backdrop-blur-md
        from-indigo-500
        to-purple-600
        text-white
        ">
            <h1 className="text-5xl font-bold">ShopReact Store</h1>
            <p className="text-lg mt-4">Shop the best deals online</p>
            <CategoryFilter 
            setCategory={setCategory}
            search= {search}
            setSearch={setSearch}/>
            <ProductGrid products={filteredProducts} />
        </div>
    );
};

export default Home;