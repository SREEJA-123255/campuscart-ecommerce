import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { addProduct as addProductApi } from "../services/api";

function AddProduct() {
  const { user } = useAuth();
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    condition: "",
    description: "",
    seller: "",
    image: "",
  });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const addProduct = async (e) => {
    e.preventDefault();

    if (!product.name || !product.price || !product.category) {
      setMessage("Please fill required details");
      setIsError(true);
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const payload = {
        name: product.name,
        price: Number(product.price),
        category: product.category,
        description: product.description || "No description",
        image: product.image || "/assets/products/dsa-book.jpg",
        stock: 1,
      };

      await addProductApi(payload);

      setMessage("Product listed successfully ✅");
      setIsError(false);
      setProduct({ name: "", price: "", category: "", condition: "", description: "", seller: "", image: "" });
    } catch (err) {
      setMessage(err.message || "Failed to add product");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-tag">💰 Campus Sell</div>
        <h1>➕ Sell Your Item</h1>
        <p>List your books, gadgets and hostel essentials</p>

        <form className="product-form" onSubmit={addProduct}>
          <input type="text" name="name" placeholder="Product Name" value={product.name} onChange={handleChange} />
          <input type="number" name="price" placeholder="Price" value={product.price} onChange={handleChange} />

          <select name="category" value={product.category} onChange={handleChange}>
            <option value="">Select Category</option>
            <option>Books</option>
            <option>Gadgets</option>
            <option>Hostel Essentials</option>
            <option>Accessories</option>
          </select>

          <select name="condition" value={product.condition} onChange={handleChange}>
            <option value="">Select Condition</option>
            <option>New</option>
            <option>Like New</option>
            <option>Used - Good</option>
            <option>Used</option>
          </select>

          <input type="text" name="seller" placeholder="Seller Name" value={product.seller} onChange={handleChange} />
          <input type="text" name="image" placeholder="Image URL" value={product.image} onChange={handleChange} />

          <textarea name="description" placeholder="Product Description" value={product.description} onChange={handleChange} />

          <button type="submit" disabled={loading}>
            {loading ? "⏳ Publishing..." : "📤 Publish Product"}
          </button>
        </form>

        {message && <h3 style={{ color: isError ? "#dc2626" : "#16a34a" }}>{message}</h3>}
      </div>
    </div>
  );
}

export default AddProduct;
