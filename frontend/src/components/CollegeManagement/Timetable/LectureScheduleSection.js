import React, { useState } from "react";
import LectureScheduleForm from "./LectureScheduleForm";
import LectureScheduleList from "./LectureScheduleList";

function LectureScheduleSection() {
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h3 style={{ fontWeight: 700, fontSize: "1.3rem", marginBottom: 0 }}>Lecture Schedules</h3>
          <div style={{ color: "#6b7280", fontSize: "1rem" }}>
            Add, edit, and view lecture schedules
          </div>
        </div>
        <button
          style={{
            background: "#2563eb",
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
          + Add Schedule
        </button>
      </div>
      {showForm && (
        <div
          style={{
            background: "#eff6ff",
            borderRadius: 10,
            padding: "1.5rem",
            marginBottom: "2rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            border: "1px solid #bae6fd"
          }}
        >
          <div style={{ fontWeight: 600, fontSize: "1.1rem", color: "#2563eb", marginBottom: "1rem" }}>
            Create New Schedule
          </div>
          <LectureScheduleForm
            onSuccess={() => {
              setRefresh(r => !r);
              setShowForm(false);
            }}
            onCancel={() => setShowForm(false)}
            showCancel
          />
        </div>
      )}
      <LectureScheduleList refresh={refresh} />
    </div>
  );
}

export default LectureScheduleSection;