import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi";
import { useCart } from "../hooks/useCart";

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            const data = await 
            getProductById(id);
            setProduct(data);
        };

        fetchProduct();
    }, [id]);

    if (!product) return <p>Loading product...</p>;

    return (
        <div style={{ padding: "40px "}}>
            <img
              src={product.image} 
              alt={product.title}
              width="200"
            />

            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <p>category: {product.category}</p>
            <h3>${product.price}</h3>
            <button onClick={() => addToCart(product)}>
                Add To Cart
            </button>
        </div>
    
);
};

export default ProductDetail;
