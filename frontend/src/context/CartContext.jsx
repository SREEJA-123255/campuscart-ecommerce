import React, { createContext, useState, useEffect, useCallback } from "react";
import {
  fetchCart,
  addToCartApi,
  removeCartItem,
  fetchWishlist,
  addToWishlistApi,
  removeWishlistItem,
} from "../services/api";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [message, setMessage] = useState("");

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  // ── Load cart & wishlist from API on mount & when user changes ──
  const loadCart = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setCart([]);
      return;
    }
    try {
      const data = await fetchCart();
      // Transform API response → local format with _id as id
      const items = data.cartItems.map((item) => ({
        _id: item._id,
        id: item.product?._id || item.product,
        name: item.product?.name || "Unknown",
        price: item.product?.price || 0,
        image: item.product?.image || "",
        category: item.product?.category || "",
        seller: item.product?.seller || "College",
        quantity: item.quantity,
      }));
      setCart(items);
    } catch (err) {
      console.error("Failed to load cart:", err);
    }
  }, []);

  const loadWishlist = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setWishlist([]);
      return;
    }
    try {
      const data = await fetchWishlist();
      const items = data.wishlist.map((item) => ({
        _id: item._id,
        id: item.product?._id || item.product,
        name: item.product?.name || "Unknown",
        price: item.product?.price || 0,
        image: item.product?.image || "",
        category: item.product?.category || "",
        seller: item.product?.seller || "College",
      }));
      setWishlist(items);
    } catch (err) {
      console.error("Failed to load wishlist:", err);
    }
  }, []);

  useEffect(() => {
    loadCart();
    loadWishlist();
  }, [loadCart, loadWishlist]);

  // ── Add to Cart (local fallback if not logged in) ──
  const addToCart = async (product) => {
    const token = localStorage.getItem("token");
    if (token && product._id) {
      try {
        await addToCartApi(product._id, 1);
        await loadCart();
        showMessage("\u2705 Product added to cart");
        return;
      } catch (err) {
        console.error("API addToCart failed, falling back:", err);
      }
    }
    // Fallback: local state
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product._id || item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          (item.id === product._id || item.id === product.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          _id: product._id || String(Date.now()),
          id: product._id || product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          seller: product.seller || "College",
          quantity: 1,
        },
      ];
    });
    showMessage("\u2705 Product added to cart");
  };

  // ── Remove from Cart ──
  const removeFromCart = async (id) => {
    const token = localStorage.getItem("token");
    // try API first
    const item = cart.find((i) => i.id === id);
    if (token && item?._id && item._id.length > 10) {
      try {
        await removeCartItem(item._id);
        await loadCart();
        showMessage("\u274C Product removed from cart");
        return;
      } catch (err) {
        console.error("API removeCartItem failed, falling back:", err);
      }
    }
    setCart((prev) => prev.filter((item) => item.id !== id));
    showMessage("\u274C Product removed from cart");
  };

  // ── Increase / Decrease Quantity (local-only for now) ──
  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // ── Add to Wishlist ──
  const addWishlist = async (product) => {
    const token = localStorage.getItem("token");
    if (token && product._id) {
      try {
        await addToWishlistApi(product._id);
        await loadWishlist();
        showMessage("\u2764\uFE0F Added to wishlist");
        return;
      } catch (err) {
        if (err.message?.includes("already exists")) {
          showMessage("\u26A0\uFE0F Already in wishlist");
          return;
        }
      }
    }
    // Fallback local
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product._id || item.id === product.id);
      if (exists) {
        showMessage("\u26A0\uFE0F Already in wishlist");
        return prev;
      }
      return [
        ...prev,
        {
          _id: product._id || String(Date.now()),
          id: product._id || product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          seller: product.seller || "College",
        },
      ];
    });
    showMessage("\u2764\uFE0F Added to wishlist");
  };

  // ── Remove from Wishlist ──
  const removeWishlist = async (id) => {
    const token = localStorage.getItem("token");
    const item = wishlist.find((i) => i.id === id);
    if (token && item?._id && item._id.length > 10) {
      try {
        await removeWishlistItem(item._id);
        await loadWishlist();
        showMessage("\u274C Removed from wishlist");
        return;
      } catch (err) {
        console.error("API removeWishlistItem failed:", err);
      }
    }
    setWishlist((prev) => prev.filter((item) => item.id !== id));
    showMessage("\u274C Removed from wishlist");
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        message,
        showMessage,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        addWishlist,
        removeWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
