import React, { useState } from "react";
import EnrollmentForm from "./EnrollmentForm";
import EnrollmentList from "./EnrollmentList";

function EnrollmentPage() {
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(false);

  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", padding: "2rem 0" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontWeight: 700, fontSize: "2.2rem", marginBottom: 0 }}>Student Enrollment</h1>
          <div style={{ color: "#6b7280", fontSize: "1.1rem" }}>
            Manage student registrations and enrollments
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
            display: showForm ? "none" : "block"
          }}
          onClick={() => setShowForm(true)}
        >
          <span style={{ marginRight: 8, fontSize: "1.1em" }}>👤</span> Enroll Student
        </button>
      </div>

      {/* Enroll Student Form */}
      {showForm && (
        <div
          style={{
            background: "#eff6ff",
            borderRadius: 10,
            padding: "1.5rem",
            marginBottom: "2rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            border: "1px solid #bfdbfe"
          }}
        >
          <div style={{ fontWeight: 600, fontSize: "1.2rem", color: "#2563eb", marginBottom: "1rem" }}>
            Enroll New Student
          </div>
          <EnrollmentForm
            onSuccess={() => {
              setRefresh(r => !r);
              setShowForm(false);
            }}
            onCancel={() => setShowForm(false)}
            showCancel
          />
        </div>
      )}

      {/* Student List */}
      <EnrollmentList key={refresh} />
    </div>
  );
}

export default EnrollmentPage;