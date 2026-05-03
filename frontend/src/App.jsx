import { useState } from "react";
import StudentForm from "./components/StudentForm";
import RiskDashboard from "./components/RiskDashboard";
import "./index.css";

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePredict = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Cannot connect to backend. Make sure uvicorn is running on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0a0e1a 0%, #111827 100%)" }}>
      <div style={{
        background: "linear-gradient(90deg, #4f46e5, #7c3aed)",
        padding: "16px 32px", display: "flex", alignItems: "center",
        gap: "12px", boxShadow: "0 4px 20px rgba(79,70,229,0.4)"
      }}>
        <div style={{ fontSize: "28px" }}>🎯</div>
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: "700", color: "white" }}>PlaceIQ</h1>
          <p style={{ fontSize: "12px", color: "#c4b5fd" }}>AI-Powered Placement Risk Predictor</p>
        </div>
        <div style={{ marginLeft: "auto", background: "rgba(255,255,255,0.15)", borderRadius: "20px", padding: "4px 14px", fontSize: "12px", color: "white" }}>
          🟢 Model Live
        </div>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: result ? "1fr 1.5fr" : "1fr",
        maxWidth: result ? "1300px" : "600px",
        margin: "32px auto", gap: "24px", padding: "0 24px"
      }}>
        <StudentForm onPredict={handlePredict} loading={loading} />
        {error && (
          <div style={{ background: "#450a0a", border: "1px solid #dc2626", borderRadius: "12px", padding: "20px", color: "#fca5a5" }}>
            ⚠️ {error}
          </div>
        )}
        {result && <RiskDashboard result={result} />}
      </div>
    </div>
  );
}