import React, { useState } from "react";
import DepartmentForm from "./DepartmentForm";
import DepartmentList from "./DepartmentList";

function DepartmentPage() {
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleEdit = (department) => {
    setEditData(department);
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
          <h1 style={{ fontWeight: 700, fontSize: "2.2rem", marginBottom: 0 }}>Departments</h1>
          <div style={{ color: "#6b7280", fontSize: "1.1rem" }}>
            Manage academic departments and their information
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
          + Add Department
        </button>
      </div>

      {/* Department Form */}
      {showForm && (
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
            {editData ? "Edit Department" : "Add New Department"}
          </div>
          <DepartmentForm
            editData={editData}
            onSuccess={handleSuccess}
            onCancel={handleCancel}
            showCancel
          />
        </div>
      )}

      {/* Department List */}
      <DepartmentList 
        key={refresh} 
        onEdit={handleEdit}
      />
    </div>
  );
}

export default DepartmentPage;