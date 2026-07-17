import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [user, setUser] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (user.email === "" || user.password === "") {
      setMessage("Please enter email and password");
      setIsError(true);
      return;
    }
    setLoading(true);
    setMessage("");
    const result = await login(user.email, user.password);
    setLoading(false);
    if (result.success) {
      setMessage("Login Successful ✅");
      setIsError(false);
      setTimeout(() => navigate("/"), 1000);
    } else {
      setMessage(result.message + " ⚠️");
      setIsError(true);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-tag">🎓 Student Portal</div>
        <h1>🔓 Student Login</h1>
        <p>Login to your CampusCart account</p>
        <form onSubmit={handleLogin}>
          <input type="email" name="email" placeholder="Student Email" value={user.email} onChange={handleChange} />
          <input type="password" name="password" placeholder="Password" value={user.password} onChange={handleChange} />
          <button type="submit">🚀 Login</button>
        </form>
        {message && <h3 style={{ color: isError ? "#dc2626" : "#16a34a" }}>{message}</h3>}
        <p>
          New student?{" "}
          <button className="link-btn" onClick={() => navigate("/register")}>Register Here</button>
        </p>
      </div>
    </div>
  );
}

export default Login;
