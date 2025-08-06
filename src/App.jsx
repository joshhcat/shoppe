import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { ProductList } from "./components/ProductList";
import Cart from "./components/Cart";
import { CartProvider } from "./context/CartContext"; // ✅ Correct path
import "./App.css";

function App() {
  const handleAddToCart = (product) => {
    console.log("Added to cart:", product);
  };

  return (
    <CartProvider>
      <Router>
        <div className="app-body">
          <header className="app-header">
            <div className="nav-links">
              <Link to="/">🏠 Home</Link>
              <Link to="/cart">🛒 View Cart</Link> {/* ✅ lowercase path */}
            </div>
          </header>

          <main className="app-main">
            <Routes>
              <Route
                path="/"
                element={<ProductList onAddToCart={handleAddToCart} />}
              />
              <Route path="/cart" element={<Cart />} />{" "}
              {/* ✅ lowercase path */}
            </Routes>
          </main>

          <footer className="app-footer">&copy; store ni joshua</footer>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
