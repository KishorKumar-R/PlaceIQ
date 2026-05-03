import { useState } from "react";

const inputStyle = { width: "100%", padding: "10px 14px", background: "#1e2640", border: "1px solid #374151", borderRadius: "8px", color: "#e2e8f0", fontSize: "14px", outline: "none" };
const labelStyle = { display: "block", fontSize: "13px", color: "#9ca3af", marginBottom: "6px", fontWeight: "500" };

export default function StudentForm({ onPredict, loading }) {
  const [form, setForm] = useState({
    cgpa: "", internship_months: "", institute_tier: "",
    course: "B.Tech CS", region: "Metro", hiring_index: "", backlogs: "0",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    onPredict({
      cgpa: parseFloat(form.cgpa),
      internship_months: parseInt(form.internship_months),
      institute_tier: parseInt(form.institute_tier),
      course: form.course, region: form.region,
      hiring_index: parseFloat(form.hiring_index),
      backlogs: parseInt(form.backlogs),
    });
  };

  return (
    <div style={{ background: "#111827", borderRadius: "16px", padding: "28px", border: "1px solid #1f2937", boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}>
      <h2 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "6px", color: "#f9fafb" }}>Student Profile</h2>
      <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "24px" }}>Enter student details to predict placement risk</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div>
            <label style={labelStyle}>CGPA (out of 10)</label>
            <input style={inputStyle} name="cgpa" type="number" step="0.1" min="0" max="10" placeholder="e.g. 7.8" value={form.cgpa} onChange={handleChange} />
          </div>
          <div>
            <label style={labelStyle}>Internship Months</label>
            <input style={inputStyle} name="internship_months" type="number" min="0" max="24" placeholder="e.g. 3" value={form.internship_months} onChange={handleChange} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div>
            <label style={labelStyle}>Institute Tier</label>
            <select style={inputStyle} name="institute_tier" value={form.institute_tier} onChange={handleChange}>
              <option value="">Select tier</option>
              <option value="1">Tier 1 — IIT</option>
              <option value="2">Tier 2 — NIT</option>
              <option value="3">Tier 3 — State Univ.</option>
              <option value="4">Tier 4 — Private</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Backlogs</label>
            <input style={inputStyle} name="backlogs" type="number" min="0" placeholder="0" value={form.backlogs} onChange={handleChange} />
          </div>
        </div>

        <div>
          <label style={labelStyle}>Course</label>
          <select style={inputStyle} name="course" value={form.course} onChange={handleChange}>
            <option>B.Tech CS</option>
            <option>B.Tech ECE</option>
            <option>MBA</option>
            <option>BCA</option>
            <option>MCA</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Region</label>
          <select style={inputStyle} name="region" value={form.region} onChange={handleChange}>
            <option>Metro</option>
            <option>Tier-2</option>
            <option>Tier-3</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Hiring Index (0.0 – 1.0)</label>
          <input style={inputStyle} name="hiring_index" type="number" step="0.01" min="0" max="1" placeholder="e.g. 0.75" value={form.hiring_index} onChange={handleChange} />
        </div>

        <button onClick={handleSubmit} disabled={loading} style={{
          width: "100%", padding: "14px",
          background: loading ? "#374151" : "linear-gradient(90deg, #4f46e5, #7c3aed)",
          color: "white", border: "none", borderRadius: "10px",
          fontSize: "15px", fontWeight: "600", cursor: loading ? "not-allowed" : "pointer",
          marginTop: "8px", boxShadow: "0 4px 15px rgba(79,70,229,0.4)"
        }}>
          {loading ? "⏳ Predicting..." : "🔍 Predict Placement Risk"}
        </button>
      </div>
    </div>
  );
}