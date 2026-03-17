import { useCart } from "../hooks/useCart"
import ThemeToggle from "../components/ThemeToggle"


const Navbar = ({ toggleCart }) => {
    const { totalItems } = useCart();

    return (
        <nav className="flex justify-between items-center px-8 py-4 bg-white dark:bg-gray-900 shadow-md">
            <h2 className="text-2xl font-bold text-indigo-600">ShopReact</h2>
            <div className="flex gap-6 items-center">
                <ThemeToggle />
                <button
                onClick={toggleCart}
                 className="
                relative text-xl cursor-pointer p-2
                ">
                    🛒
                    {totalItems > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                            {totalItems}
                        </span>
                    )}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;