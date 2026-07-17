import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [student, setStudent] = useState({ name: "", email: "", password: "", mobile: "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (student.name === "" || student.email === "" || student.password === "" || student.mobile === "") {
      setMessage("Please fill all details");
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