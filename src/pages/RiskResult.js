import Navbar from "../components/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Doughnut } from "react-chartjs-2";
import GaugeChart from "react-gauge-chart";

ChartJS.register(ArcElement, Tooltip, Legend);

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
};

const btnPrimary = {
  background: "#0d9488",
  color: "white",
  padding: "8px 14px",
  borderRadius: "8px",
  border: "none",
  marginLeft: "10px",
  cursor: "pointer"
};

const btnLight = {
  background: "#e5e7eb",
  padding: "8px 14px",
  borderRadius: "8px",
  border: "none",
  marginRight: "10px",
  cursor: "pointer"
};

export default function RiskResult() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // ✅ SAFE DATA EXTRACTION
  const backend = state?.backend || {};
  const form = state?.form || {};
  const treatmentCost = Number(state?.treatmentCost || 0);
const treatmentName = state?.treatmentName || "Treatment";
const hospitalName = state?.hospitalName || "Hospital";
const hospitalLocation = state?.hospitalLocation || "";

  const oop = Number(state?.oop || 0);
  const surplus = Number(state?.surplus || 0);

  // ✅ SAFE NUMBERS
  const income = Number(form.income || 0);
  const expenses = Number(form.expenses || 0);
  const emi = Number(form.emi || 0);
  const savingsVal = Number(form.savings || 0);

  // 🔹 PRINT
  const handlePrint = () => window.print();

  // 🔹 DOWNLOAD (keep simple for now)
  const handleDownload = () => {
    import("html2pdf.js").then((html2pdf) => {
      html2pdf.default().from(document.body).save("Risk_Report.pdf");
    });
  };

  const handleSupport = () => navigate("/support");

  const handleRecalculate = () => {
    navigate("/hospitals");
  };

  // ✅ CALCULATIONS FIXED
  const months = surplus > 0 ? oop / surplus : 0;

  let riskLevel = backend?.risk || "Low";
  if (months > 36 || surplus <= 0) riskLevel = "Very High";
  else if (months > 18) riskLevel = "High";
  else if (months > 6) riskLevel = "Medium";

  const annualIncome = income * 12;
  const che = annualIncome ? (oop / annualIncome) * 100 : 0;

  const emiRatio = income ? emi / income : 0;

  let score = Number(backend?.score || 0);

  if (form.dependents > 3) score += 10;
  if (form.chronic === "Yes") score += 10;
  if (form.insuranceType === "No Insurance") score += 20;
  if (form.location === "Rural") score += 10;
  if (form.hospitalType === "Private") score += 10;

  if (score > 100) score = 100;

  const debtProbability = score;

  // ✅ PIE FIX
  // ✅ NEW COST BREAKDOWN (LIKE YOUR IMAGE)

// ✅ SAFE NUMBERS (VERY IMPORTANT)
const totalCost = Number(treatmentCost) || 0;


// insurance logic
let insurancePercent = 0;

if (form?.insuranceType === "Strong Private Insurance") {
  insurancePercent = 0.5;
} else if (form?.insuranceType === "Government Scheme") {
  insurancePercent = 0.4;
} else if (form?.insuranceType === "Basic Insurance") {
  insurancePercent = 0.2;
} else {
  insurancePercent = 0;
}

// ✅ SAFE INSURANCE
const insurance = Number(totalCost * insurancePercent) || 0;

// ✅ SAFE SAVINGS USED
const savingsUsed = Math.min(savingsVal, totalCost - insurance) || 0;

// ✅ FINAL (NO NaN POSSIBLE)
const amountToFinance = Math.max(
  0,
  totalCost - insurance - savingsUsed
) || 0;

// OPTIONAL (for pie)
const loan = amountToFinance;

// ✅ PIE DATA FIX
const pieValues = [savingsUsed, insurance, loan];

const isAllZero = pieValues.every(v => v === 0);

const pieData = {
  labels: ["Your Savings", "Est. Insurance", "Loan/EMI"],
  datasets: [
    {
      data: isAllZero ? [1, 1, 1] : pieValues,
      backgroundColor: ["#10b981", "#0ea5e9", "#ef4444"],
      borderWidth: 0
    }
  ]
};

<Doughnut 
  data={pieData} 
  options={{ 
    maintainAspectRatio: false,
    cutout: "60%"   // 👈 important
  }} 
/>

  // ✅ RECOMMENDATIONS FIX
  let recommendations = [];

  if (riskLevel === "Very High") {
    recommendations = [
      "Avoid taking treatment without financial planning",
      "Look for government aid immediately",
      "Consider cheaper hospital options"
    ];
  } else if (riskLevel === "High") {
    recommendations = [
      "Explore crowdfunding options",
      "Apply for government schemes",
      "Avoid high-interest loans"
    ];
  } else if (riskLevel === "Medium") {
    recommendations = [
      "Plan EMI carefully",
      "Use insurance",
      "Reduce expenses"
    ];
  } else {
    recommendations = [
      "You are financially stable",
      "No loan required",
      "Use savings wisely"
    ];
  }

  return (
    <>
      <Navbar />

      <div style={{ background: "#f5f7fa", minHeight: "100vh", padding: "40px" }}>

        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <h1>Risk Assessment Dashboard</h1>
            <p>Comprehensive analysis of your medical financial risk</p>
          </div>

          <div>
            <button onClick={handlePrint} style={btnLight}>Print</button>
            <button onClick={handleDownload} style={btnPrimary}>Download Report</button>
          </div>
        </div>

        {/* TOP */}
        <div style={{ ...card, marginTop: "20px", display: "flex", justifyContent: "space-between" }}>
          <div>
            <h3>{treatmentName}</h3>
<p>{hospitalName} ({hospitalLocation})</p>
<h2>₹ {treatmentCost.toLocaleString()}</h2>
          </div>
        </div>

        {/* GRID */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginTop: "20px" }}>

          <div style={card}>
            <h3>Risk Score</h3>
            <GaugeChart percent={score / 100} />
            <h2>{score}</h2>
            <p>{riskLevel} Risk</p>
          </div>

          <div style={card}>
            <h3>Cost Breakdown</h3>
<p style={{ color: "#6b7280" }}>
  How your treatment will be funded
</p>
            <div style={{ width: "300px", height: "300px", margin: "auto" }}>
              <Doughnut data={pieData} options={{ maintainAspectRatio: false }} />
            </div>
          </div>

          <div style={card}>
            <h3>Recommendations</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
  {recommendations.map((r, i) => {
    const isHighRisk = r.toLowerCase().includes("avoid") || r.toLowerCase().includes("apply");

    return (
      <div
        key={i}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          background: "#f3f4f6",
          padding: "12px 16px",
          borderRadius: "10px"
        }}
      >
        {/* ICON */}
        <span style={{ fontSize: "20px" }}>
          {isHighRisk ? "⚠️" : "⚠️"}
        </span>

        {/* TEXT */}
        <span>{r}</span>
      </div>
    );
  })}
</div>
          </div>

        </div>

        {/* SECOND GRID */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginTop: "20px" }}>

          <div style={card}>
            <h3>Key Metrics</h3>
            <p>Debt Probability: {debtProbability}%</p>
            <p>Financial Burden: {che.toFixed(1)}%</p>
            <p>EMI Burden: {(emiRatio * 100).toFixed(1)}%</p>
            <p>Recovery Time: {months.toFixed(1)} months</p>
          </div>

          <div style={card}>
            <h3>Financial Summary</h3>
            <p>Treatment Cost: ₹ {treatmentCost}</p>
            <p>Savings: ₹ {savingsVal}</p>
            <h4>Amount to Finance: ₹ {amountToFinance}</h4>
          </div>

          <div style={card}>
            <h3>Quick Actions</h3>

            <button onClick={handleSupport} style={btnLight}>
              Financial Support
            </button>

            <button onClick={handleRecalculate} style={btnLight}>
              Recalculate
            </button>
          </div>

        </div>

      </div>
    </>
  );
}