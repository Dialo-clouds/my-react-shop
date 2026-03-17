import { useEffect, useState } from "react";
import { getAllProducts } from "../api/productsApi"

export const useProducts = () => {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await
                getAllProducts();
            setProducts(data);
            } catch (error) {
               setError("Failed to fetch products");
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);
    return {products, loading, error};
};