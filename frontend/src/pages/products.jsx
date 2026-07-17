import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const params = {};
        if (category !== "All") params.category = category;
        if (search) params.keyword = search;
        const data = await getProducts(params);
        setProducts(data.products);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search, category]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      <h1>{"\u{1F6D2}"} CampusCart Products</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Books">Books</option>
          <option value="Gadgets">Gadgets</option>
          <option value="Hostel Essentials">Hostel Essentials</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      {loading ? (
        <h2 style={{ textAlign: "center", color: "#64748B" }}>Loading products...</h2>
      ) : (
        <div className="products">
          {filteredProducts.length === 0 ? (
            <h2>No Products Found</h2>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Products;
