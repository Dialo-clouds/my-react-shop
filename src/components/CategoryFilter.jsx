import { useEffect, useState } from "react";

import { getCategories } from "../api/productsApi";

const CategoryFilter = ({ setCategory, search, setSearch}) => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () =>
        {
            try {
               const data = await
               getCategories();
               setCategories(data);
            } catch (error) {
              console.error("Error fetching categories:", error );
            }
        };
        fetchCategories();
    }, []);

    return (

        <div
          className="flex  items-center justify-center  gap-4 p-4 bg-gray-900 rounded"
        >
            <input
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none
            focus:ring-2 focus:ring-blue-500"
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => 
                    setSearch(e.target.value)
                }
            />


            <button 
            className="border border-gray-400 rounded px-4 py-2  hover:bg-gray-200
            hover:text-gray-900 transition-colours text-white"
            onClick={() => setCategory("all")}>
                All
            </button>

            {categories.map((cat) => (
                <button
                className="border border-gray-400 rounded px-4 py-2  hover:bg-gray-200
            hover:text-gray-900 transition-colours text-white"
                  key={cat}
                  onClick={() => 
                    setCategory(cat)
                  }  
                >
                    {cat}
                </button>
            ))}
        </div>
    );
};

export default CategoryFilter