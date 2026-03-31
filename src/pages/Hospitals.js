import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import HospitalCard from "../components/HospitalCard";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";


export default function Hospitals() {
  const navigate = useNavigate();
  const location = useLocation();
const stateHospitals = location.state?.hospitals || [];

  const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
};

const tagStyle = {
  background: "#f1f5f9",
  padding: "4px 10px",
  borderRadius: "10px",
  fontSize: "12px",
};

const btnStyle = {
  marginTop: "15px",
  width: "100%",
  padding: "10px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  background: "#f9fafb",
  cursor: "pointer",
};

const [search, setSearch] = useState("");

const [hospitals, setHospitals] = useState(stateHospitals);
const [city, setCity] = useState("All");

// Filter hospitals
const filteredHospitals = hospitals.filter((h) => {

  const name = h.name || "";
  const location = h.location || h.city || "";
  const treatments = h.treatments || [];

  const searchText = search.toLowerCase();

  const matchesCity =
    city === "All" || location === city;

  const matchesSearch =
    name.toLowerCase().includes(searchText) ||
    location.toLowerCase().includes(searchText) ||
    treatments.some((t) => {
  const treatmentName =
    typeof t === "string" ? t : t.name || "";
  return treatmentName.toLowerCase().includes(searchText);
})

  return matchesCity && matchesSearch;
});

    
    useEffect(() => {
  if (stateHospitals.length > 0) {
    // ✅ USE SEARCH RESULT FROM HOME
    setHospitals(stateHospitals);
  } else {
    // ✅ NORMAL LOAD
    fetch("http://localhost:5000/hospitals")
      .then(res => res.json())
      .then(data => setHospitals(data));
  }
}, []);

return (
  <>
    <Navbar />

    <div style={{ background: "#f8fafc", minHeight: "100vh", padding: "40px" }}>
      
      {/* HEADER */}
      <h1 style={{ fontSize: "28px", fontWeight: "700" }}>
        Find Hospitals in India
      </h1>

      <p style={{ color: "#6b7280", marginTop: "8px" }}>
        View and compare treatment costs across different hospitals in your area
      </p>

      {/* SEARCH + FILTER */}
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          gap: "10px",
        }}
      >
        {/* Search */}
        <input
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  placeholder="Search by hospital name, city, or treatment..."
  style={{
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ddd",
  }}
/>

        {/* City Filter */}
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        >
          <option value="All">All Cities</option>
          <option value="Delhi">Delhi</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Chennai">Chennai</option>
          <option value="Kolkata">Kolkata</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Pune">Pune</option>
          
        </select>

        {/* Type Filter */}
        <select
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        >
          <option>All Types</option>
          <option>Private</option>
          <option>Government</option>
        </select>
      </div>

      {/* COUNT */}
      <p style={{ marginTop: "20px", color: "#6b7280" }}>
        {filteredHospitals.length} hospitals found
      </p>

      {/* HOSPITAL GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {filteredHospitals.map((hospital) => (
          <div key={hospital.name} style={cardStyle}>
            
            {/* TOP */}
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <h3 style={{ fontWeight: "600" }}>{hospital.name}</h3>

              <span
                style={{
                  background:
                    hospital.type === "Private" ? "#0d9488" : "#22c55e",
                  color: "white",
                  padding: "4px 10px",
                  borderRadius: "20px",
                  fontSize: "12px",
                }}
              >
                {hospital.type}
              </span>
            </div>

            {/* LOCATION */}
            <p style={{ color: "#6b7280", marginTop: "5px" }}>
              📍 {hospital.location}, India
            </p>

            {/* RATING */}
            <p style={{ marginTop: "10px" }}>
              ⭐ {hospital.rating} • 🏥 500+ beds
            </p>

            {/* TREATMENTS */}
            <div style={{ marginTop: "10px" }}>
              <p style={{ fontSize: "14px", color: "#6b7280" }}>
                Treatments
              </p>

              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {hospital.treatments.slice(0, 2).map((t, i) => (
  <span key={i} style={tagStyle}>
    {t.name}
  </span>
))}
              </div>
            </div>

            {/* BUTTON */}
            <button
              onClick={() =>
                navigate("/treatments", { state: { hospital } })
              }
              style={btnStyle}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  </>
);
}