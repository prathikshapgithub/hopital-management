import React, { useState, useEffect } from "react";
import ResultForm from "./ResultForm";
import ResultList from "./ResultList";

function ResultPage() {
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [summary, setSummary] = useState({
    passRate: 0,
    avgScore: 0,
    topScore: 0,
  });

  // Fetch summary stats from your backend or calculate from results
  useEffect(() => {
    // Example: fetchResults().then(...) and calculate stats
    // For now, use static values for demo
    setSummary({
      passRate: 75,
      avgScore: 75.5,
      topScore: 92,
    });
  }, [refresh]);

  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", padding: "2rem 0" }}>
      {/* Summary Cards */}
      <div style={{ display: "flex", gap: "2rem", marginBottom: "2rem" }}>
        <div style={{
          flex: 1,
          background: "#f0fdf4",
          borderRadius: 10,
          padding: "1.2rem 1.5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)"
        }}>
          <span style={{ fontSize: 28, color: "#22c55e" }}>🏆</span>
          <div style={{ fontWeight: 600, color: "#16a34a", fontSize: 22, marginTop: 8 }}>{summary.passRate}%</div>
          <div style={{ color: "#64748b", fontWeight: 500, fontSize: 15 }}>Pass Rate</div>
        </div>
        <div style={{
          flex: 1,
          background: "#f0f9ff",
          borderRadius: 10,
          padding: "1.2rem 1.5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)"
        }}>
          <span style={{ fontSize: 28, color: "#2563eb" }}>🎖️</span>
          <div style={{ fontWeight: 600, color: "#2563eb", fontSize: 22, marginTop: 8 }}>{summary.avgScore}</div>
          <div style={{ color: "#64748b", fontWeight: 500, fontSize: 15 }}>Average Score</div>
        </div>
        <div style={{
          flex: 1,
          background: "#faf5ff",
          borderRadius: 10,
          padding: "1.2rem 1.5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)"
        }}>
          <span style={{ fontSize: 28, color: "#a21caf" }}>📈</span>
          <div style={{ fontWeight: 600, color: "#a21caf", fontSize: 22, marginTop: 8 }}>{summary.topScore}</div>
          <div style={{ color: "#64748b", fontWeight: 500, fontSize: 15 }}>Top Score</div>
        </div>
      </div>

      {/* Header and Add Result Button */}
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontWeight: 700, fontSize: "1.7rem", marginBottom: 0 }}>Exam Results</h2>
          <div style={{ color: "#6b7280", fontSize: "1.1rem" }}>
            Manage student examination results and grades
          </div>
        </div>
        <button
          style={{
            background: "#eab308",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "0.6rem 1.5rem",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            display: showForm ? "none" : "block"
          }}
          onClick={() => setShowForm(true)}
        >
          + Add Result
        </button>
      </div>

      {/* Add Result Form */}
      {showForm && (
        <div
          style={{
            background: "#fefce8",
            borderRadius: 10,
            padding: "1.5rem",
            marginBottom: "2rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            border: "1px solid #fde68a"
          }}
        >
          <div style={{ fontWeight: 600, fontSize: "1.2rem", color: "#eab308", marginBottom: "1rem" }}>
            Add Exam Result
          </div>
          <ResultForm
            onSuccess={() => {
              setRefresh(r => !r);
              setShowForm(false);
            }}
            onCancel={() => setShowForm(false)}
            showCancel
          />
        </div>
      )}

      {/* Results List */}
      <ResultList key={refresh} />
    </div>
  );
}

export default ResultPage;