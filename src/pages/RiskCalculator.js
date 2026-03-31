import Navbar from "../components/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function RiskCalculator() {
  const { state } = useLocation(); // treatment data
  
  const navigate = useNavigate();

  const card = {
  background: "white",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
};

const grid2 = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "15px",
  marginBottom: "20px"
};

const input = {
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #ddd"
};

const inputFull = {
  ...input,
  width: "100%",
  marginBottom: "10px"
};

const section = {
  marginTop: "20px"
};

const sectionTitle = {
  marginBottom: "10px",
  fontWeight: "600"
};

const highlight = {
  marginTop: "10px",
  fontWeight: "600",
  color: "#0d9488"
};

const btnFull = {
  width: "100%",
  marginTop: "20px",
  background: "#0d9488",
  color: "white",
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  cursor: "pointer"
};

  // 🔹 Form State
  const [form, setForm] = useState({
    insuranceType: "No Insurance",
    eligible: "",
    coverageLimit: 0,
    covered: "",
    provider: "",
    sumInsured: 0,
    coveragePercent: 0,
    copay: 0,
    waiting: "",
    income: 0,
    expenses: 0,
    emi: 0,
    savings: 0,
    dependents: 0,
    children: 0,
    elderly: 0,
    chronic: "No",
    employment: "Stable",
    location: "Urban",
    state: "",
    hospitalType: "Private",
  });

  const location = useLocation();
const treatmentCost = location.state?.treatmentCost || 0;
const treatmentName = location.state?.treatmentName || "";
const hospitalName = location.state?.hospitalName || "";
const hospitalLocation = location.state?.hospitalLocation || "";

const [oop, setOop] = useState(treatmentCost);

  // 🔹 Handle Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 Auto Calculations


  let insuranceCoverage = 0;

  if (form.insuranceType === "Private Insurance") {
    insuranceCoverage =
      (treatmentCost * Number(form.coveragePercent || 0)) / 100;
  }

  if (form.insuranceType === "Government Scheme" && form.covered === "Yes") {
    insuranceCoverage = Math.min(
      treatmentCost,
      Number(form.coverageLimit || 0)
    );
  }

  const calculatedOOP = treatmentCost - insuranceCoverage;
  useEffect(() => {
  setOop(calculatedOOP);
}, [insuranceCoverage, treatmentCost]);

  const surplus =
    Number(form.income) -
    (Number(form.expenses) + Number(form.emi));

  // 🔹 Submit
  const handleSubmit = async () => {
  try {
    console.log("🚀 Button Clicked");

    const payload = {
      income: Number(form.income || 0),
      expenses: Number(form.expenses || 0),
      emi: Number(form.emi || 0),
      savings: Number(form.savings || 0),
      oop: Number(oop || 0),
    };

    console.log("📤 Sending to backend:", payload);
    
    const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
  alert("Please login first ❌");
  return;
}

const res = await fetch("http://localhost:5000/predict", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
  ...payload,
  userId: user._id
}),
});

    const data = await res.json();

    console.log("✅ Backend Response:", data);

    // 🔥 Navigate with backend data
    navigate("/result", {
  state: {
    oop,
    surplus,
    form,
    treatmentCost,
    treatmentName,
    hospitalName,
    hospitalLocation,
    backend: data,
  },
});

  } catch (error) {
    console.error("❌ Error:", error);
    alert("Backend connection failed ❌");
  }
};

  return (
  <>
    <Navbar />

    <div style={{
      background: "#f5f7fa",
      minHeight: "100vh",
      padding: "40px"
    }}>

      {/* HEADER */}
      <div style={{ marginBottom: "20px" }}>
        <h1 style={{
          fontSize: "28px",
          fontWeight: "700",
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>
          📟 Financial Risk Calculator
        </h1>

        <p style={{ color: "#6b7280" }}>
          Calculate your risk before making healthcare decisions
        </p>
      </div>

      {/* INFO BAR */}
      <div style={{
        background: "#e6f4f1",
        padding: "12px",
        borderRadius: "10px",
        color: "#0d9488",
        marginBottom: "30px"
      }}>
        ℹ Calculating risk for: <b>
  {treatmentName} at {hospitalName} ({hospitalLocation})
</b>
      </div>

      {/* MAIN GRID */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1.5fr 1fr",
        gap: "25px"
      }}>

        {/* LEFT SIDE */}
        <div style={card}>

          <h3 style={{ marginBottom: "10px" }}>
            Enter Your Financial Details
          </h3>

          <p style={{ color: "#6b7280", marginBottom: "20px" }}>
            Provide accurate information for better risk assessment
          </p>

          {/* GRID FORM */}
          <div style={grid2}>

            <input name="income" placeholder="₹ Monthly Income" onChange={handleChange} style={input} />
            <input name="savings" placeholder="₹ Available Savings" onChange={handleChange} style={input} />

            <select name="insuranceType" onChange={handleChange} style={input}>
              <option>No Insurance</option>
              <option>Government Scheme</option>
              <option>Private Insurance</option>
            </select>

            <input name="dependents" placeholder="Number of Dependents" onChange={handleChange} style={input} />

            <input name="emi" placeholder="₹ Existing EMIs" onChange={handleChange} style={input} />
            <input
  value={oop}
  onChange={(e) => setOop(e.target.value)}
  style={input}
/>

          </div>

          {/* 🔹 EXTRA SECTIONS */}

          {/* INSURANCE DETAILS */}
          <div style={section}>
            <h4 style={sectionTitle}>Insurance Details</h4>

            {form.insuranceType === "Government Scheme" && (
              <>
                <input name="eligible" placeholder="Eligible (Yes/No)" onChange={handleChange} style={inputFull} />
                <input name="coverageLimit" placeholder="Coverage Limit ₹" onChange={handleChange} style={inputFull} />
                <input name="covered" placeholder="Covered Treatment (Yes/No)" onChange={handleChange} style={inputFull} />
              </>
            )}

            {form.insuranceType === "Private Insurance" && (
              <>
                <input name="provider" placeholder="Provider Name" onChange={handleChange} style={inputFull} />
                <input name="sumInsured" placeholder="Sum Insured ₹" onChange={handleChange} style={inputFull} />
                <input name="coveragePercent" placeholder="Coverage %" onChange={handleChange} style={inputFull} />
                <input name="copay" placeholder="Co-pay %" onChange={handleChange} style={inputFull} />
                <input name="waiting" placeholder="Waiting Completed" onChange={handleChange} style={inputFull} />
              </>
            )}

            <p style={highlight}>Out-of-Pocket Cost: ₹ {oop}</p>
            
          </div>

          {/* FINANCIAL */}
          <div style={section}>
            <h4 style={sectionTitle}>Financial Profile</h4>

            <input name="expenses" placeholder="Expenses ₹" onChange={handleChange} style={inputFull} />

            <p style={highlight}>Monthly Surplus: ₹ {surplus}</p>
          </div>

          {/* DEPENDENTS */}
          <div style={section}>
            <h4 style={sectionTitle}>Family Details</h4>

            <input name="children" placeholder="Children <5" onChange={handleChange} style={inputFull} />
            <input name="elderly" placeholder="Elderly >60" onChange={handleChange} style={inputFull} />
          </div>

          {/* OTHER */}
          <div style={section}>
            <h4 style={sectionTitle}>Other Details</h4>

            <select name="chronic" onChange={handleChange} style={inputFull}>
              <option>No Chronic Illness</option>
              <option>Yes</option>
            </select>

            <select name="employment" onChange={handleChange} style={inputFull}>
              <option>Stable</option>
              <option>Moderate</option>
              <option>Unstable</option>
            </select>

            <select name="location" onChange={handleChange} style={inputFull}>
              <option>Urban</option>
              <option>Rural</option>
            </select>

            <input name="state" placeholder="State (India)" onChange={handleChange} style={inputFull} />

            <select name="hospitalType" onChange={handleChange} style={inputFull}>
              <option>Private</option>
              <option>Government</option>
            </select>
          </div>

          {/* BUTTON */}
          <button onClick={handleSubmit} style={btnFull}>
            Calculate Financial Risk →
          </button>

        </div>

        {/* RIGHT PANEL */}
        <div style={{
          ...card,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: "#9ca3af"
        }}>
          <div style={{ fontSize: "50px" }}>🧮</div>

          <h3 style={{ marginTop: "10px", color: "#374151" }}>
            Enter details to calculate risk
          </h3>

          <p>Fill the form to see your financial risk assessment</p>
        </div>

      </div>
    </div>
  </>
);
}