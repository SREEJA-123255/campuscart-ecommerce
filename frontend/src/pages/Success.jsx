import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Success() {
  const navigate = useNavigate();
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    const id = localStorage.getItem("lastOrderId");
    if (id) {
      setOrderId(id);
      localStorage.removeItem("lastOrderId");
    } else {
      setOrderId("CC" + Math.floor(100000 + Math.random() * 900000));
    }
  }, []);

  return (
    <div className="success-container">
      <div className="success-card">
        <h1>{"\u{1F389}"} Order Confirmed!</h1>
        <h2>Thank you for shopping with CampusCart</h2>
        <p>
          {"\u{1F4E6}"} Order ID: <strong>{orderId}</strong>
        </p>
        <p>
          Your order will be available at your selected pickup point.
        </p>
        <div className="success-buttons">
          <button onClick={() => navigate("/")}>
            {"\u{1F3E0}"} Back To Home
          </button>
          <button onClick={() => navigate("/products")}>
            {"\u{1F6D2}"} Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default Success;
