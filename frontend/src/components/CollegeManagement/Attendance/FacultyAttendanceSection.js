import React, { useState } from "react";
import FacultyAttendanceForm from "./FacultyAttendanceForm";
import FacultyAttendanceList from "./FacultyAttendanceList";

function FacultyAttendanceSection() {
  const [activeTab, setActiveTab] = useState("mark");

  return (
    <div>
      {/* Tab Navigation */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }}>
        <button
          onClick={() => setActiveTab("mark")}
          style={{
            background: activeTab === "mark" ? "#22c55e" : "#f3f4f6",
            color: activeTab === "mark" ? "#fff" : "#374151",
            border: "none",
            borderRadius: 8,
            padding: "0.75rem 1.5rem",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          Mark Attendance
        </button>
        <button
          onClick={() => setActiveTab("view")}
          style={{
            background: activeTab === "view" ? "#22c55e" : "#f3f4f6",
            color: activeTab === "view" ? "#fff" : "#374151",
            border: "none",
            borderRadius: 8,
            padding: "0.75rem 1.5rem",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          View Records
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "mark" ? (
        <FacultyAttendanceForm onSuccess={() => setActiveTab("view")} />
      ) : (
        <FacultyAttendanceList />
      )}
    </div>
  );
}

export default FacultyAttendanceSection;