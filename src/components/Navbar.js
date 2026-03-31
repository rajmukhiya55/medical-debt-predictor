import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const linkStyle = (path) =>
    `text-sm font-medium transition ${
      location.pathname === path
        ? "text-black"
        : "text-gray-600 hover:text-black"
    }`;

    const handleLogout = () => {
  localStorage.removeItem("user");   // ✅ clear user
  navigate("/login");               // ✅ redirect
};

return (
  <nav style={{ background: "#f3f4f6", borderBottom: "1px solid #ddd" }}>
    
    {/* Container */}
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "12px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >

      {/* LEFT */}
      <div
        style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}
        onClick={() => navigate("/home")}
      >
        <div
          style={{
            background: "#0d9488",
            color: "white",
            padding: "8px",
            borderRadius: "8px",
            fontSize: "14px",
          }}
        >
          💓
        </div>
        <h1 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937" }}>
          MedDebt
        </h1>
      </div>

      {/* CENTER */}
      <div
        style={{
          display: "flex",
          gap: "30px",
          alignItems: "center",
        }}
      >
        <Link
          to="/home"
          style={{ textDecoration: "none", color: "#6b7280", fontWeight: "500" }}
        >
          Home
        </Link>

        <Link
          to="/hospitals"
          style={{ textDecoration: "none", color: "#6b7280", fontWeight: "500" }}
        >
          Hospitals
        </Link>

        <Link
          to="/risk"
          style={{ textDecoration: "none", color: "#6b7280", fontWeight: "500" }}
        >
          Risk Calculator
        </Link>

        <Link
          to="/support"
          style={{ textDecoration: "none", color: "#6b7280", fontWeight: "500" }}
        >
          Support Options
        </Link>

        <Link
          to="/history"
          style={{ textDecoration: "none", color: "#6b7280", fontWeight: "500" }}
        >
          History
        </Link>
      </div>

      {/* RIGHT */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        

        <button
          onClick={() => navigate("/")}
          style={{
            background: "transparent",
            border: "none",
            color: "#6b7280",
            cursor: "pointer",
            fontWeight: "500",
          }}
        >
          Sign In
        </button>

        <button
          onClick={() => navigate("/signup")}
          style={{
            background: "#0d9488",
            color: "white",
            padding: "8px 16px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "500",
          }}
        >
          Get Started
        </button>

        <button onClick={handleLogout}
        style={{
            background: "#0d9488",
            color: "white",
            padding: "8px 16px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "500",
          }}>
  Logout
</button>
      </div>

    </div>
  </nav>
);
}