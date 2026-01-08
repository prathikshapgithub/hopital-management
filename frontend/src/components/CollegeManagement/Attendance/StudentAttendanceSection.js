import React, { useState } from "react";
import StudentAttendanceForm from "./StudentAttendanceForm";
import StudentAttendanceList from "./StudentAttendanceList";

function StudentAttendanceSection() {
  const [activeTab, setActiveTab] = useState("mark");

  return (
    <div>
      {/* Tab Navigation */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }}>
        <button
          onClick={() => setActiveTab("mark")}
          style={{
            background: activeTab === "mark" ? "#2563eb" : "#f3f4f6",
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
            background: activeTab === "view" ? "#2563eb" : "#f3f4f6",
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
        <StudentAttendanceForm onSuccess={() => setActiveTab("view")} />
      ) : (
        <StudentAttendanceList />
      )}
    </div>
  );
}

export default StudentAttendanceSection;