import { createContext, useReducer } from "react";
import { cartReducer } from "./cartReducer";
import { useCart } from "../hooks/useCart";

export const CartContext = 
createContext();

const initialState = [];

export const CartProvider = 
({ children }) => {
    const [cartItems, dispatch] =
    useReducer(cartReducer, initialState);

    const totalItems = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const totalPrice = cartItems.reduce((sum, item) => sum +
    Number(item.price) * item.quantity, 0)
    ;

    const addToCart = (product) =>
        dispatch({ type: "ADD_ITEM",
            payload: product
        });

    const removeItem = (id) =>
        dispatch({type: "REMOVE_ITEM",
            payload: id
        });

    const increaseQty = (id) =>
        dispatch({ type: "INCREASE_QTY",
            payload: id
        });

    const decreaseQty = (id) =>
        dispatch({ type: "DECREASE-QTY",
            payload: id
        });

    const clearCart = () =>
        dispatch({ type: "CLEAR_CART" });
    const value = {
        cartItems,
        totalItems,
        totalPrice,
        addToCart,
        removeItem,
        increaseQty,
        decreaseQty,
        clearCart
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );

};

export default CartContext;