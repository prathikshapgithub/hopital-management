import React, { useState } from "react";
import ExamForm from "./ExamForm";
import ExamList from "./ExamList";

function ExamPage() {
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleEdit = (exam) => {
    setEditData(exam);
    setShowForm(true);
  };

  const handleSuccess = () => {
    setRefresh(r => !r);
    setShowForm(false);
    setEditData(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditData(null);
  };

  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", padding: "2rem 0" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontWeight: 700, fontSize: "2.2rem", marginBottom: 0 }}>Exam Management</h1>
          <div style={{ color: "#6b7280", fontSize: "1.1rem" }}>
            Schedule and manage academic examinations
          </div>
        </div>
        <button
          style={{
            background: "#ea580c",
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
          + Add Exam
        </button>
      </div>

      {/* Exam Form */}
      {showForm && (
        <div
          style={{
            background: "#fff7ed",
            borderRadius: 10,
            padding: "1.5rem",
            marginBottom: "2rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            border: "1px solid #fdba74"
          }}
        >
          <div style={{ fontWeight: 600, fontSize: "1.2rem", color: "#ea580c", marginBottom: "1rem" }}>
            {editData ? "Edit Exam" : "Schedule New Exam"}
          </div>
          <ExamForm
            editData={editData}
            onSuccess={handleSuccess}
            onCancel={handleCancel}
            showCancel
          />
        </div>
      )}

      {/* Exam List */}
      <ExamList 
        key={refresh} 
        onEdit={handleEdit}
      />
    </div>
  );
}

export default ExamPage;