import React, { useState } from "react";
import { detectScheduleConflicts } from "../../../apis/collegeApi";

function ConflictDetectionSection() {
  const [conflicts, setConflicts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDetect = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await detectScheduleConflicts();
      setConflicts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError("Failed to detect conflicts.");
      setConflicts([]);
    }
    setLoading(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h3 style={{ fontWeight: 700, fontSize: "1.3rem", marginBottom: 0 }}>Conflict Detection</h3>
          <div style={{ color: "#6b7280", fontSize: "1rem" }}>
            Detect scheduling conflicts
          </div>
        </div>
        <button
          style={{
            background: "#ef4444",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "0.5rem 1.2rem",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer"
          }}
          onClick={handleDetect}
          disabled={loading}
        >
          {loading ? "Detecting..." : "Detect Conflicts"}
        </button>
      </div>
      {error && (
        <div style={{ color: "#b91c1c", background: "#fee2e2", padding: "0.75rem", borderRadius: 6, marginBottom: 16 }}>
          {error}
        </div>
      )}
      {conflicts.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {conflicts.map((conf, idx) => (
            <div
              key={idx}
              style={{
                border: `2px solid ${conf.type === 'Room Conflict' ? '#ef4444' : '#facc15'}`,
                background: conf.type === 'Room Conflict' ? '#fef2f2' : '#fefce8',
                borderRadius: 8,
                padding: "1rem 1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "1.5rem"
              }}
            >
              <span style={{
                fontWeight: 700,
                color: conf.type === 'Room Conflict' ? "#ef4444" : "#f59e42",
                minWidth: 120
              }}>
                {conf.type}
              </span>
              <span style={{ flex: 1 }}>{conf.details}</span>
              <span style={{
                background: conf.status === "Unresolved" ? "#fee2e2" : "#bbf7d0",
                color: conf.status === "Unresolved" ? "#ef4444" : "#16a34a",
                borderRadius: 6,
                padding: "0.2rem 0.7rem",
                fontWeight: 500,
                fontSize: "0.97rem",
                marginRight: 8
              }}>
                {conf.status || "Unresolved"}
              </span>
              <button
                style={{
                  background: "#fff",
                  color: conf.status === "Unresolved" ? "#ef4444" : "#16a34a",
                  border: `1px solid ${conf.status === "Unresolved" ? "#ef4444" : "#16a34a"}`,
                  borderRadius: 6,
                  padding: "0.4rem 1.2rem",
                  fontWeight: 600,
                  fontSize: "1rem",
                  cursor: "pointer"
                }}
              >
                Resolve
              </button>
            </div>
          ))}
        </div>
      ) : (
        !loading && <p className="text-muted" style={{ color: "#888" }}>No conflicts detected.</p>
      )}
    </div>
  );
}

export default ConflictDetectionSection;