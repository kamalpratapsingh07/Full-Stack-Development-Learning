import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  // State variables for form inputs
  const BASE_URL = "http://localhost:4000";
  const [formData, setFormData] = useState({
    name: "Anurag Singh",
    email: "anurag@gmail.com",
    password: "abcd",
  });

  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Handler for input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handler for form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`${BASE_URL}/user/register`, {
      method: "POST",
      body: JSON.stringify(formData),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();
    // console.log(data);
    if (data.error) {
      setError(data.error);
    } else {
      setIsSuccess(true);
      setTimeout(() => {
        navigate("/");
      }, 2000);
    }
  };

 return (
  <div className="register-container">
    <h2>User Registration</h2>

    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          required
        />
      </div>

      <p className="error-message">{error}</p>

      <button type="submit" className="register-btn">
        {isSuccess ? "Registration Successful" : "Register"}
      </button>
    </form>
  </div>
);
};

export default Register;
