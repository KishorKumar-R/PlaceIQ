export default function RiskDashboard({ result }) {
  const { placement_outcome, placement_probability, risk_score, salary_band,
    risk_level, narrative, strengths, concerns, recommended_actions } = result;

  const riskColor = risk_level === "LOW RISK" ? "#22c55e" : risk_level === "MODERATE RISK" ? "#f59e0b" : "#ef4444";

  const outcomeLabel = {
    placed_3m: "Placed within 3 Months", placed_6m: "Placed within 6 Months",
    placed_12m: "Placed within 12 Months", at_risk: "At Risk — Needs Intervention"
  }[placement_outcome] || placement_outcome;

  const card = (extra = {}) => ({ background: "#111827", borderRadius: "14px", padding: "20px", border: "1px solid #1f2937", ...extra });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div style={card({ borderLeft: `4px solid ${riskColor}` })}>
          <p style={{ fontSize: "12px", color: "#6b7280", marginBottom: "6px" }}>PREDICTED OUTCOME</p>
          <p style={{ fontSize: "16px", fontWeight: "700", color: riskColor }}>{outcomeLabel}</p>
          <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "4px" }}>{risk_level}</p>
        </div>
        <div style={card()}>
          <p style={{ fontSize: "12px", color: "#6b7280", marginBottom: "8px" }}>RISK SCORE</p>
          <div style={{ display: "flex", alignItems: "flex-end", gap: "6px" }}>
            <span style={{ fontSize: "40px", fontWeight: "800", color: riskColor, lineHeight: 1 }}>{risk_score}</span>
            <span style={{ fontSize: "16px", color: "#6b7280", marginBottom: "4px" }}>/100</span>
          </div>
          <div style={{ background: "#1f2937", borderRadius: "6px", height: "6px", marginTop: "10px" }}>
            <div style={{ width: `${risk_score}%`, height: "100%", background: riskColor, borderRadius: "6px" }} />
          </div>
        </div>
      </div>

      <div style={card()}>
        <p style={{ fontSize: "12px", color: "#6b7280", marginBottom: "14px" }}>PLACEMENT PROBABILITY</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
          {[["3 Months", placement_probability["3_months"], "#818cf8"],
            ["6 Months", placement_probability["6_months"], "#a78bfa"],
            ["12 Months", placement_probability["12_months"], "#c084fc"]].map(([label, val, color]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "28px", fontWeight: "800", color }}>{val}%</div>
              <div style={{ fontSize: "12px", color: "#6b7280", marginTop: "2px" }}>{label}</div>
              <div style={{ background: "#1f2937", borderRadius: "4px", height: "5px", marginTop: "8px" }}>
                <div style={{ width: `${val}%`, height: "100%", background: color, borderRadius: "4px" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={card()}>
        <p style={{ fontSize: "12px", color: "#6b7280", marginBottom: "10px" }}>EXPECTED SALARY BAND</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "12px", color: "#6b7280" }}>Min</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#34d399" }}>{salary_band.min}</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "12px", color: "#6b7280" }}>Median</div>
            <div style={{ fontSize: "22px", fontWeight: "800", color: "#10b981" }}>{salary_band.median}</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "12px", color: "#6b7280" }}>Max</div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#34d399" }}>{salary_band.max}</div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div style={card()}>
          <p style={{ fontSize: "12px", color: "#6b7280", marginBottom: "10px" }}>✅ STRENGTHS</p>
          {strengths.length === 0
            ? <p style={{ fontSize: "13px", color: "#6b7280" }}>None identified</p>
            : strengths.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
                <span style={{ color: "#22c55e" }}>●</span>
                <span style={{ fontSize: "13px", color: "#d1fae5" }}>{s}</span>
              </div>
            ))}
        </div>
        <div style={card()}>
          <p style={{ fontSize: "12px", color: "#6b7280", marginBottom: "10px" }}>⚠️ CONCERNS</p>
          {concerns.length === 0
            ? <p style={{ fontSize: "13px", color: "#6b7280" }}>No major concerns</p>
            : concerns.map((c, i) => (
              <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
                <span style={{ color: "#ef4444" }}>●</span>
                <span style={{ fontSize: "13px", color: "#fee2e2" }}>{c}</span>
              </div>
            ))}
        </div>
      </div>

      <div style={card()}>
        <p style={{ fontSize: "12px", color: "#6b7280", marginBottom: "12px" }}>🚀 RECOMMENDED ACTIONS</p>
        {recommended_actions.map((action, i) => (
          <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start", background: "#1a1f35", borderRadius: "8px", padding: "10px 14px", marginBottom: "8px" }}>
            <span style={{ background: "#4f46e5", color: "white", borderRadius: "50%", width: "22px", height: "22px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "700", flexShrink: 0 }}>{i + 1}</span>
            <span style={{ fontSize: "13px", color: "#c7d2fe" }}>{action}</span>
          </div>
        ))}
      </div>

      <div style={card({ background: "#0f172a", border: "1px solid #312e81" })}>
        <p style={{ fontSize: "12px", color: "#818cf8", marginBottom: "10px" }}>🤖 AI RISK NARRATIVE</p>
        <p style={{ fontSize: "13px", color: "#c7d2fe", lineHeight: "1.7", whiteSpace: "pre-line" }}>{narrative}</p>
      </div>
    </div>
  );
}