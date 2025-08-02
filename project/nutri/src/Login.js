import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [isLogin, setIsLogin] = useState(false);

  const defaultCredentials = {
    username: "pavitra@gmail.com",
    password: "Pavitra@26",
  };

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const validateForm = () => {
    const newErrors = {};
    if (!formData.username.trim()) {
      newErrors.username = "Email is required";
    } else if (
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i.test(formData.username)
    ) {
      newErrors.username = "Invalid email format";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters long";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      if (
        formData.username === defaultCredentials.username &&
        formData.password === defaultCredentials.password
      ) {
        setIsLogin(true);
        navigate("/Home");
      } else {
        setIsLogin(false);
        alert("Invalid credentials");
      }
    }
  };

  return (
    <>
      <div className="Login">
        <form onSubmit={handleSubmit}>
          <h1>Login</h1>
          <label>Email:</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
          {errors.username && <span className="error">{errors.username}</span>}
          <br />
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {errors.password && <span className="error">{errors.password}</span>}
          <br />
          <button type="submit">Login</button>
          <div>
            {isLogin ? <h1>Welcome admin</h1> : <h1>Please Login</h1>}
          </div>
        </form>
      </div>
    </>
  );
}
