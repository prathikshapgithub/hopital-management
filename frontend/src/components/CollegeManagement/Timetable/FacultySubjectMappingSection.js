import React, { useState } from "react";
import FacultySubjectMappingForm from "./FacultySubjectMappingForm";
import FacultySubjectMappingList from "./FacultySubjectMappingList";

function FacultySubjectMappingSection() {
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h3 style={{ fontWeight: 700, fontSize: "1.3rem", marginBottom: 0 }}>Faculty-Subject Mapping</h3>
          <div style={{ color: "#6b7280", fontSize: "1rem" }}>
            Assign faculty to subjects
          </div>
        </div>
        <button
          style={{
            background: "#a855f7",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "0.5rem 1.2rem",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
            display: showForm ? "none" : "block"
          }}
          onClick={() => setShowForm(true)}
        >
          + Map Faculty to Subject
        </button>
      </div>
      {showForm && (
        <div
          style={{
            background: "#f3e8ff",
            borderRadius: 10,
            padding: "1.5rem",
            marginBottom: "2rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            border: "1px solid #e9d5ff"
          }}
        >
          <div style={{ fontWeight: 600, fontSize: "1.1rem", color: "#a855f7", marginBottom: "1rem" }}>
            Map Faculty to Subject
          </div>
          <FacultySubjectMappingForm
            onSuccess={() => {
              setRefresh(r => !r);
              setShowForm(false);
            }}
            onCancel={() => setShowForm(false)}
            showCancel
          />
        </div>
      )}
      <FacultySubjectMappingList refresh={refresh} />
    </div>
  );
}

export default FacultySubjectMappingSection;