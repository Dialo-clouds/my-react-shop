import { use } from "react";
import { useState, useEffect } from "react"

const ThemeToggle = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("Theme");
    if (savedTheme) {
      setTheme(savedTheme);
      if(savedTheme === "dark"){
        document.documentElement.classList.add("dark");
      }
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, []);

  const toggleTheme = () => {
    if (theme === "light") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setTheme("dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setTheme("light");
    }
  };

  return (
    <button
    onClick={toggleTheme}
    className="px-4 py-2 bg-gray-200 dark:bg-gray-700 dark:text-white rounded"
    >
      {theme === "light" ? "Dark" : "Light"}
    </button>
  );
};

export default ThemeToggle;