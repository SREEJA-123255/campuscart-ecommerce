import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyProducts } from "../services/api";

function MyProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getMyProducts();
        setProducts(data.products || []);
      } catch (err) {
        console.error("Failed to load my products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <h1>📦 My Products</h1>
        <h2 style={{ textAlign: "center", color: "#64748B" }}>Loading your products...</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>📦 My Published Products</h1>

      {products.length === 0 ? (
        <div className="empty-box">
          <h2>📭 No Products Yet</h2>
          <p>Products you publish will appear here.</p>
          <Link to="/add-product">
            <button className="btn-primary" style={{ marginTop: 16 }}>
              ➕ Publish Your First Product
            </button>
          </Link>
        </div>
      ) : (
        <div className="orders-container">
          {products.map((product) => (
            <div className="order-card" key={product._id}>
              <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: 140,
                    height: 140,
                    objectFit: "cover",
                    borderRadius: 12,
                    flexShrink: 0,
                  }}
                  onError={(e) => {
                    e.target.src = "/assets/products/dsa-book.jpg";
                  }}
                />
                <div style={{ flex: 1 }}>
                  <h2>{product.name}</h2>
                  <p>💰 ₹{product.price}</p>
                  <p>📂 {product.category}</p>
                  <p>📝 {product.description?.substring(0, 100)}{product.description?.length > 100 ? "..." : ""}</p>
                  <p style={{ color: "#64748B", fontSize: 13, marginTop: 8 }}>
                    📅 Published: {new Date(product.createdAt).toLocaleDateString()}
                  </p>
                  <Link to={`/product/${product._id}`}>
                    <button className="btn-primary" style={{ marginTop: 10, padding: "8px 20px", fontSize: 13 }}>
                      🔍 View Details
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyProducts;
