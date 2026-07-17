import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [student, setStudent] = useState({ name: "", email: "", password: "", confirmPassword: "", mobile: "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (student.name === "" || student.email === "" || student.password === "" || student.confirmPassword === "" || student.mobile === "") {
      setMessage("Please fill all details");
      setIsError(true);
      return;
    }
    if (student.password !== student.confirmPassword) {
      setMessage("Passwords do not match");
      setIsError(true);
      return;
    }
    setLoading(true);
    setMessage("");
    const result = await register(student.name, student.email, student.mobile, student.password);
    setLoading(false);
    if (result.success) {
      setMessage("Registration Successful ✅ Please login now");
      setIsError(false);
      setTimeout(() => navigate("/login"), 1500);
    } else {
      setMessage(result.message + " ⚠️");
      setIsError(true);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-tag">🎓 Student Portal</div>
        <h1>📝 Student Register</h1>
        <p>Create your CampusCart account</p>
        <form onSubmit={handleRegister}>
          <input type="text" name="name" placeholder="Student Name" value={student.name} onChange={handleChange} />
          <input type="email" name="email" placeholder="Student Email" value={student.email} onChange={handleChange} />
          <input type="password" name="password" placeholder="Create Password" value={student.password} onChange={handleChange} />
          <div style={{ position: "relative" }}>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={student.confirmPassword}
              onChange={handleChange}
              style={{ width: "100%", boxSizing: "border-box", paddingRight: "40px" }}
            />
            <span
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", cursor: "pointer", userSelect: "none", display: "flex", alignItems: "center" }}
            >
              {showConfirmPassword ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2">
                  <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" strokeLinecap="round" strokeLinejoin="round" />
                  <line x1="1" y1="1" x2="23" y2="23" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          </div>
          <input type="text" name="mobile" placeholder="Phone Number" value={student.mobile} onChange={handleChange} />
          <button type="submit">✅ Create Account</button>
        </form>
        {message && <h3 style={{ color: isError ? "#dc2626" : "#16a34a" }}>{message}</h3>}
        <p>
          Already registered?{" "}
          <button className="link-btn" onClick={() => navigate("/login")}>Login</button>
        </p>
      </div>
    </div>
  );
}

export default Register;