import { useCart } from "../hooks/useCart";
import CartItem from "./CartItem";

const CartDrawer = ({isOpen, onClose}) => {
    const {cartItems, totalPrice} = useCart();

    if (!isOpen) return null;

    return (
        <>
        <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
        ></div>

        <div className="fixed right-0 top-0 w-[350px] h-screen bg-white dark:bg-gray-900
         text-black dark:text-white shadow-xl z-50 flex flex-col">
            <div className="flex justify-between items-center p-4 border-b">
                <h2 className="text-lg font-bold">Your Cart</h2>
                <button
                onClick={onClose}
                 className="text-xl font-bold hover:opacity-70">
                    ❌
                </button>

            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {cartItems.length === 0 ? (
                    <p className="text-gray-500 text-center">Your cart is empty</p>
                ) : (
                    cartItems.map((item) => (
                        <CartItem key={item.id} item={item} />
                    ))
                )}
            </div>

            {cartItems.length > 0 && (
                <div className="border-t p-4">
                    <h3 className="font-bold mb-3">Total: ${totalPrice.toFixed(2)}</h3>
                    <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
                        Checkout
                    </button>

                </div>
            )}

        </div>
        </>
    );
};

export default CartDrawer;