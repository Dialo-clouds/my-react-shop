import Home from "./pages/Home.jsx"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import { useState } from "react";
import CartDrawer from "./components/CartDrawer.jsx"
import ProductDetail from "./pages/ProductDetail.jsx";
import { CartProvider } from "./context/CartContext.jsx";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar toggleCart={() => 
          setIsCartOpen(prev => !prev)}
        />
        <div className="p-6">
          <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
      </div>
      <CartDrawer 
      isOpen={isCartOpen}
      onClose={() =>
        setIsCartOpen(false)
      } />
    </BrowserRouter>
    </CartProvider>
    
  );
};

export default App;