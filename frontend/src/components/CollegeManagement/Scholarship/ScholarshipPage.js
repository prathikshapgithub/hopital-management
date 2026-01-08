import React, { useState, useEffect } from "react";
import ScholarshipForm from "./ScholarshipForm";
import ScholarshipList from "./ScholarshipList";

function ScholarshipPage() {
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [summary, setSummary] = useState({
    totalDistributed: 48000,
    recipients: 14,
    activePrograms: 4,
  });

  // You can fetch summary stats from your backend if needed
  useEffect(() => {
    // Example: fetchScholarshipSummary().then(setSummary)
    // For now, use static values for demo
    setSummary({
      totalDistributed: 48000,
      recipients: 14,
      activePrograms: 4,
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
          <span style={{ fontSize: 28, color: "#22c55e" }}>💲</span>
          <div style={{ fontWeight: 600, color: "#16a34a", fontSize: 22, marginTop: 8 }}>${summary.totalDistributed.toLocaleString()}</div>
          <div style={{ color: "#64748b", fontWeight: 500, fontSize: 15 }}>Total Distributed</div>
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
          <span style={{ fontSize: 28, color: "#2563eb" }}>👥</span>
          <div style={{ fontWeight: 600, color: "#2563eb", fontSize: 22, marginTop: 8 }}>{summary.recipients}</div>
          <div style={{ color: "#64748b", fontWeight: 500, fontSize: 15 }}>Recipients</div>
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
          <span style={{ fontSize: 28, color: "#a21caf" }}>🏅</span>
          <div style={{ fontWeight: 600, color: "#a21caf", fontSize: 22, marginTop: 8 }}>{summary.activePrograms}</div>
          <div style={{ color: "#64748b", fontWeight: 500, fontSize: 15 }}>Active Programs</div>
        </div>
      </div>

      {/* Header and Add Scholarship Button */}
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontWeight: 700, fontSize: "1.7rem", marginBottom: 0 }}>Scholarships</h2>
          <div style={{ color: "#6b7280", fontSize: "1.1rem" }}>
            Manage scholarship programs and recipients
          </div>
        </div>
        <button
          style={{
            background: "#ec4899",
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
          + Add Scholarship
        </button>
      </div>

      {/* Add Scholarship Form */}
      {showForm && (
        <div
          style={{
            background: "#fdf2f8",
            borderRadius: 10,
            padding: "1.5rem",
            marginBottom: "2rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            border: "1px solid #fbcfe8"
          }}
        >
          <div style={{ fontWeight: 600, fontSize: "1.2rem", color: "#ec4899", marginBottom: "1rem" }}>
            Create New Scholarship
          </div>
          <ScholarshipForm
            onSuccess={() => {
              setRefresh(r => !r);
              setShowForm(false);
            }}
            onCancel={() => setShowForm(false)}
            showCancel
          />
        </div>
      )}

      {/* Scholarship List */}
      <ScholarshipList key={refresh} />
    </div>
  );
}

export default ScholarshipPage;