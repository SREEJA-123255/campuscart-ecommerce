import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart, wishlist } = useContext(CartContext);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">📚 CampusCart</Link>
      </div>
      <div className="nav-links">
        <Link to="/">🏠 Home</Link>
        <Link to="/products">🛒 Products</Link>
        <Link to="/add-product">➕ Sell</Link>
        <Link to="/my-products">📦 My Products</Link>
        <Link to="/wishlist">❤️ Wishlist ({wishlist.length})</Link>
        <Link to="/cart">🛒 Cart ({cart.length})</Link>
        <Link to="/orders">📋 Orders</Link>
        {user ? (
          <>
            <Link to="/profile" className="nav-user">👤 {user.name}</Link>
            <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
          </>
        ) : (
          <Link to="/login">🔓 Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
