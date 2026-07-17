import React, { useEffect, useState } from "react";
import { fetchOrders } from "../services/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await fetchOrders();
        setOrders(data.orders);
      } catch (err) {
        console.error("Failed to load orders:", err);
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <h1>{"\u{1F4E6}"} My Orders</h1>
        <h2 style={{ textAlign: "center", color: "#64748B" }}>Loading orders...</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>{"\u{1F4E6}"} My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-box">
          <h2>{"\u{1F622}"} No Orders Yet</h2>
          <p>Your placed orders will appear here.</p>
        </div>
      ) : (
        <div className="orders-container">
          {orders.map((order, index) => (
            <div className="order-card" key={order._id}>
              <h2>{"\u{1F4E6}"} Order #{index + 1}</h2>
              <p>Order ID: {order._id}</p>
              <p>Status: <strong>{order.status}</strong></p>

              <h3>{"\u{1F6D2}"} Products</h3>
              {order.products?.map((item, i) => (
                <div className="order-product" key={i}>
                  <p>{item.product?.name || "Product"}</p>
                  <p>
                    {"\u20B9"} {item.product?.price || "—"} × {item.quantity}
                  </p>
                </div>
              ))}

              <h2>Total: {"\u20B9"} {order.totalAmount}</h2>
              <p>{"\u{1F4C5}"} Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
