import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { useState } from "react";

const ProductCard = ({ product }) => {

    const navigate = useNavigate();
    const { addToCart } = useCart();
     const [showTooltip, setShowTooltip] = useState(false);

     

    const handleAddToCart = (e) => {
        e.stopPropagation();
        addToCart(product);

        setShowTooltip(true);

        setTimeout(() => {
            setShowTooltip(false);
        }, 1500);
    };

   

    return(
        <div
        className="bg-white
        dark:bg-gray-100
        rounded-2xl
        shadow-md
        hover:scale-105 transition-transform
        duration-300
        p-4
        cursor-pointer"
        onClick={() => navigate(`/product/${product.id}`)}
       
        >
            <img
            src={product.image}
            alt={product.title}
           className="h-40 mx-auto object-contain"
            />

            <p className="text-indigo-600 font-bold mt-2">{product.category}</p>
            <h3 className="
            text-indigo-600 mt-3 font-semibold line-clamp-2">{product.title}</h3>
            <p className="text-indigo-600 font-bold mt-2">${product.price}</p>
                <div className="mt-3 relative">
            <button
            className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg
            hover:bg-indigo-700 transition-colors relative"
             onClick={handleAddToCart}
            >
                Add To Cart
            </button>

            {showTooltip && (
                <span className="absolute top-0 right-0 -translate-y-full
                bg-green-500 text-white px-2 py-1
                rounded text-xs shadow-lg">
                    1 item added
                </span>
                )}
                </div>
        </div>
    );
};

export default ProductCard