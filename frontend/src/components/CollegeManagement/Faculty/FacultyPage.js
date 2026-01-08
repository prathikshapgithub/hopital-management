import React, { useState } from "react";
import FacultyForm from "./FacultyForm";
import FacultyList from "./FacultyList";

function FacultyPage() {
  const [showAdd, setShowAdd] = useState(false);
  const [refresh, setRefresh] = useState(false);

  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", padding: "2rem 0" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontWeight: 700, fontSize: "2.2rem", marginBottom: 0 }}>Faculty Management</h1>
          <div style={{ color: "#6b7280", fontSize: "1.1rem" }}>
            Manage faculty members and their department assignments
          </div>
        </div>
        <button
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "0.6rem 1.5rem",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            display: showAdd ? "none" : "block"
          }}
          onClick={() => setShowAdd(true)}
        >
          + Add Faculty
        </button>
      </div>

      {/* Add Faculty Form */}
      {showAdd && (
        <div
          style={{
            background: "#e8f0fe",
            borderRadius: 10,
            padding: "1.5rem",
            marginBottom: "2rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            border: "1px solid #c7d6f3"
          }}
        >
          <div style={{ fontWeight: 600, fontSize: "1.2rem", color: "#2563eb", marginBottom: "1rem" }}>
            Add New Faculty Member
          </div>
          <FacultyForm
            onSuccess={() => {
              setRefresh(r => !r);
              setShowAdd(false);
            }}
            onCancel={() => setShowAdd(false)}
            showCancel
          />
        </div>
      )}

      {/* Faculty List */}
      <FacultyList key={refresh} />
    </div>
  );
}

export default FacultyPage; 