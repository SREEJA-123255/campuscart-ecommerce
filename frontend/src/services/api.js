const API = "http://localhost:5000/api";

function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(endpoint, options = {}) {
  const res = await fetch(`${API}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
      ...options.headers,
    },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

// ── Auth ──
export async function loginUser(email, password) {
  return request("/users/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function registerUser(name, email, mobile, password) {
  return request("/users/register", {
    method: "POST",
    body: JSON.stringify({ name, email, mobile, password }),
  });
}

// ── Products ──
export async function addProduct(product) {
  return request("/products/add", {
    method: "POST",
    body: JSON.stringify(product),
  });
}

export async function getProducts(params = {}) {
  const query = new URLSearchParams(params).toString();
  return request(`/products${query ? `?${query}` : ""}`);
}

export async function getProductById(id) {
  return request(`/products/${id}`);
}

export async function getMyProducts() {
  return request("/products/my");
}

// ── Profile ──
export async function getProfile() {
  return request("/users/profile");
}

// ── Cart ──
export async function fetchCart() {
  return request("/cart");
}

export async function addToCartApi(productId, quantity = 1) {
  return request("/cart/add", {
    method: "POST",
    body: JSON.stringify({ product: productId, quantity }),
  });
}

export async function removeCartItem(cartItemId) {
  return request(`/cart/${cartItemId}`, { method: "DELETE" });
}

// ── Wishlist ──
export async function fetchWishlist() {
  return request("/wishlist");
}

export async function addToWishlistApi(productId) {
  return request("/wishlist/add", {
    method: "POST",
    body: JSON.stringify({ product: productId }),
  });
}

export async function removeWishlistItem(wishlistItemId) {
  return request(`/wishlist/${wishlistItemId}`, { method: "DELETE" });
}

// ── Orders ──
export async function placeOrder(products, totalAmount) {
  return request("/orders/place", {
    method: "POST",
    body: JSON.stringify({ products, totalAmount }),
  });
}

export async function fetchOrders() {
  return request("/orders");
}
