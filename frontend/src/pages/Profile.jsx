import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getProfile, getMyProducts } from "../services/api";
import { Link } from "react-router-dom";

function Profile() {
  const { user: authUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [productCount, setProductCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileData, productsData] = await Promise.all([
          getProfile(),
          getMyProducts(),
        ]);
        setProfile(profileData.user);
        setProductCount(productsData.count || productsData.products?.length || 0);
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <h1>👤 Profile</h1>
        <h2 style={{ textAlign: "center", color: "#64748B" }}>Loading profile...</h2>
      </div>
    );
  }

  const user = profile || authUser;

  return (
    <div className="container" style={{ maxWidth: 700, margin: "50px auto" }}>
      <h1>👤 My Profile</h1>

      <div
        className="order-card"
        style={{ padding: "40px 35px", textAlign: "center" }}
      >
        <div
          style={{
            width: 100,
            height: 100,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #F43F5E, #FB7185)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
            fontWeight: 800,
            color: "white",
            margin: "0 auto 20px",
          }}
        >
          {user?.name?.charAt(0)?.toUpperCase() || "?"}
        </div>

        <h2 style={{ fontSize: 26, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>
          {user?.name || "N/A"}
        </h2>

        <p style={{ color: "#64748B", marginBottom: 4 }}>📧 {user?.email || "N/A"}</p>
        <p style={{ color: "#64748B", marginBottom: 4 }}>📱 {user?.mobile || "N/A"}</p>
        <p style={{ color: "#64748B" }}>
          🆔 {user?._id || "N/A"}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 30,
            marginTop: 30,
            paddingTop: 20,
            borderTop: "1px solid #E2E8F0",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <h3 style={{ fontSize: 28, fontWeight: 800, color: "#F43F5E" }}>
              {productCount}
            </h3>
            <p style={{ color: "#64748B", fontSize: 13 }}>Published Products</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <h3 style={{ fontSize: 28, fontWeight: 800, color: "#3B82F6" }}>
              📦
            </h3>
            <Link to="/my-products" style={{ color: "#2563EB", fontSize: 13, fontWeight: 600 }}>
              View My Products →
            </Link>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            justifyContent: "center",
            marginTop: 24,
            flexWrap: "wrap",
          }}
        >
          <Link to="/my-products">
            <button className="btn-primary">📦 My Products</button>
          </Link>
          <Link to="/orders">
            <button
              className="btn-secondary"
              style={{
                background: "transparent",
                border: "2px solid #0F172A",
                color: "#0F172A",
                padding: "12px 24px",
                borderRadius: 8,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              📋 My Orders
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Profile;
