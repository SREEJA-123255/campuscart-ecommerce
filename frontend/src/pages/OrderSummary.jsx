import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrder, fetchCart } from "../services/api";

function OrderSummary() {
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);

  const order = JSON.parse(localStorage.getItem("order"));

  if (!order) {
    return (
      <div className="container">
        <h2>{"\u274C"} No Order Found</h2>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    setPlacing(true);
    // Build products array for API
    const products = order.items.map((item) => ({
      product: item.id || item._id,
      quantity: item.quantity,
    }));

    try {
      const data = await placeOrder(products, order.total);
      localStorage.setItem("lastOrderId", data.order._id);
      localStorage.removeItem("order");
      // Clear the cart on the server
      try { await fetchCart(); } catch {}
      navigate("/success");
    } catch (err) {
      alert("Failed to place order: " + err.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="summary-container">
      <h1>{"\u{1F4E6}"} Order Summary</h1>

      <div className="summary-card">
        <h2>{"\u{1F464}"} Customer Details</h2>
        <p>Name: {order.customer.name}</p>
        <p>Phone: {order.customer.phone}</p>

        <h2>{"\u{1F4CD}"} Pickup Location</h2>
        <p>{order.pickupPoint}</p>

        <h2>{"\u{1F6D2}"} Products</h2>

        {order.items.map((item) => (
          <div className="summary-product" key={item.id}>
            <p>{item.name}</p>
            <p>
              {"\u20B9"} {item.price} × {item.quantity}
            </p>
          </div>
        ))}

        <h2>Total Amount: {"\u20B9"} {order.total}</h2>

        <button onClick={handlePlaceOrder} disabled={placing}>
          {placing ? "⏳ Placing Order..." : "\u2705 Place Order"}
        </button>
      </div>
    </div>
  );
}

export default OrderSummary;
