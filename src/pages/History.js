import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function History() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return;

    fetch(`http://localhost:5000/history/${user._id}`)
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => console.error(err));

  }, []);

  return (
    <>
      <Navbar />
      <div style={{ padding: "30px" }}>
        <h2>📊 Risk History</h2>

        {data.map((item, index) => (
          <div key={index} style={{
            background: "white",
            padding: "15px",
            marginTop: "10px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
          }}>
            <p><b>Income:</b> ₹{item.income}</p>
            <p><b>Expenses:</b> ₹{item.expenses}</p>
            <p><b>EMI:</b> ₹{item.emi}</p>
            <p><b>Risk Score:</b> {item.riskScore}</p>
            <p><b>Risk Level:</b> {item.riskLevel}</p>
          </div>
        ))}
      </div>
    </>
  );
}