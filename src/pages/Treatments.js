import Navbar from "../components/Navbar";
import TreatmentCard from "../components/TreatmentCard";
import { useLocation, useNavigate } from "react-router-dom";

export default function Treatments() {
  const { state } = useLocation();
const hospital = state?.hospital;


// selected hospital
  const navigate = useNavigate();

  const card = {
  background: "white",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
};

const treatmentCard = {
  ...card,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "15px"
};

const btn = {
  marginTop: "8px",
  background: "#0d9488",
  color: "white",
  padding: "8px 14px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer"
};

if (!hospital) {
  return <h2>No hospital data found</h2>;
}

  // 🔥 Dummy Treatments (replace later with API)

if (!hospital) {
  return <h2>Loading hospital details...</h2>;
}


return (
  <>
    <Navbar />

    <div style={{
      background: "#f5f7fa",
      minHeight: "100vh",
      padding: "40px"
    }}>

      {/* BACK */}
      <div
        onClick={() => navigate("/hospitals")}
        style={{ color: "#6b7280", cursor: "pointer", marginBottom: "20px" }}
      >
        ← Back to Hospitals
      </div>

      {/* HEADER */}
<div style={{ marginBottom: "30px" }}>
  <h1 style={{ fontSize: "32px", fontWeight: "700" }}>
    {hospital?.name}

    <span
      style={{
        marginLeft: "10px",
        background: hospital?.type === "Government" ? "#16a34a" : "#0d9488",
        color: "white",
        padding: "4px 12px",
        borderRadius: "20px",
        fontSize: "12px",
      }}
    >
      {hospital?.type}
    </span>
  </h1>

  <p style={{ color: "#6b7280", marginTop: "10px" }}>
    📍 {hospital?.location}, India ⭐ 4.8 • 🏥 710 beds • ✔ accredited
  </p>
</div>

      {/* MAIN LAYOUT */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr",
        gap: "25px"
      }}>

        {/* LEFT SIDE */}
        <div>

          {/* ABOUT */}
          <div style={card}>
            <h3 style={{ marginBottom: "10px" }}>About Hospital</h3>
            <p style={{ color: "#6b7280" }}>
              Apollo Hospitals is a multi-specialty hospital known for advanced
              medical technology and experienced professionals.
            </p>

            <div style={{ marginTop: "15px" }}>
              <p><b>Address:</b> Delhi, India</p>
              <p><b>Phone:</b> +91 9876543210</p>
            </div>
          </div>

          {/* TITLE */}
          <h2 style={{ marginTop: "25px", marginBottom: "10px" }}>
            🩺 Available Treatments
          </h2>

          {/* TREATMENT LIST */}
          {hospital.treatments.map((t, i) => (
            <div key={t.id} style={treatmentCard}>

              {/* LEFT */}
              <div>
                <h3>{t.name}</h3>
                <p style={{ color: "#6b7280", fontSize: "14px" }}>
                  ⏱ {t.duration} • 🛡 {t.insurance}
                </p>
              </div>

              {/* RIGHT */}
              <div style={{ textAlign: "right" }}>
                <h2 style={{ color: "#0d9488" }}>₹ {t.cost}</h2>
                <p style={{ fontSize: "13px", color: "#6b7280" }}>
                  Cost Range: {t.range}
                </p>

                <button
                  onClick={() =>
  navigate("/risk", {
    state: {
      treatmentCost: t.cost,
      treatmentName: t.name,
      hospitalName: hospital.name,
      hospitalLocation: hospital.location   // ✅ ADD THIS
    }
  })
}
                  style={btn}
                >
                  Check Financial Risk
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div style={card}>

          <h3 style={{ marginBottom: "15px" }}>ℹ Important Information</h3>

          <div style={{ color: "#6b7280", fontSize: "14px" }}>
            <h4>Cost Disclaimer</h4>
            <p>
              Costs are estimates and may vary based on conditions and room type.
            </p>

            <h4 style={{ marginTop: "15px" }}>Government Schemes</h4>
            <p>
              Covered under Ayushman Bharat / PM-JAY if eligible.
            </p>

            <h4 style={{ marginTop: "15px" }}>Insurance</h4>
            <p>
              Most major insurance providers are accepted.
            </p>
          </div>

          <button style={{ ...btn, width: "100%", marginTop: "20px" }}>
            View Financial Support
          </button>
        </div>

      </div>
    </div>
  </>
);
}