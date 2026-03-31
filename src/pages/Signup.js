import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/signup.css";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
  name: "",
  email: "",
  password: ""
});

const handleChange = (e) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value
  });
};

const handleSignup = async () => {
  console.log("🔥 CLICK WORKING");

  try {
    const res = await fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const data = await res.json();

    console.log("✅ Response:", data);

    navigate("/login");

  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="signup-container">

      {/* LEFT SIDE */}
      <div className="signup-left">

        <div className="logo">
          <div className="logo-box">⚡</div>
          <h2>MedDebt</h2>
        </div>

        <h1>Start your journey to financial clarity</h1>
        <p>
          Create an account to access all features and start planning your healthcare expenses.
        </p>

        <ul className="features">
          <li>✔ Compare 500+ hospitals across India</li>
          <li>✔ Get accurate cost estimates in INR</li>
          <li>✔ Calculate your financial risk score</li>
          <li>✔ Discover government schemes & NGO support</li>
          <li>✔ Download detailed risk reports</li>
        </ul>

      </div>

      {/* RIGHT SIDE */}
      <div className="signup-right">

        <div>
          <h2>Create an account</h2>
          <p className="subtitle">Enter your details to get started</p>

          <div className="signup-box">

            <label>Full Name</label>
<input
  className="input"
  name="name"
  placeholder="John Doe"
  onChange={handleChange}
/>

<label>Email</label>
<input
  className="input"
  name="email"
  placeholder="you@example.com"
  onChange={handleChange}
/>

<label>Password</label>
<input
  type="password"
  className="input"
  name="password"
  placeholder="Create a password"
  onChange={handleChange}
/>

<label>Confirm Password</label>
<input
  type="password"
  className="input"
  name="confirmPassword"
  placeholder="Confirm your password"
  onChange={handleChange}
/>

            <button onClick={handleSignup}>
  Create Account →
</button>

            <p className="login-text">
              Already have an account? <Link to="/">Sign In</Link>
            </p>

            <p className="footer">
              By creating an account, you agree to our Terms of Service and Privacy Policy.
            </p>

          </div>
        </div>

      </div>

    </div>
  );
}