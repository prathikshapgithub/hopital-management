import React, { useEffect, useState } from "react";
import { fetchDepartments, deleteDepartment } from "../../../apis/collegeApi";
import { FaEdit, FaTrash, FaUserGraduate, FaChalkboardTeacher, FaBuilding, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";

function DepartmentList({ onEdit }) {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadDepartments = () => {
    setLoading(true);
    fetchDepartments()
      .then(res => {
        setDepartments(Array.isArray(res.data) ? res.data : []);
        setError(null);
      })
      .catch(() => {
        setDepartments([]);
        setError("Failed to load departments. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this department?")) {
      return;
    }
    
    setDeleteLoading(id);
    try {
      await deleteDepartment(id);
      loadDepartments();
    } catch (error) {
      setError(error.response?.data?.error || "Failed to delete department. Please try again.");
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleEdit = (department) => {
    if (onEdit) {
      onEdit(department);
    }
  };

  const filteredDepartments = departments.filter(dep =>
    dep.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (dep.code && dep.code.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const formatDate = (dateString) => {
    if (!dateString) return "Not specified";
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 10,
        padding: "1.5rem",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        marginBottom: "2rem"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div style={{ fontWeight: 700, fontSize: "1.3rem" }}>
          All Departments
          <span style={{ color: "#6b7280", fontWeight: 400, fontSize: "1rem", marginLeft: 8 }}>
            Total: {departments.length} departments
          </span>
        </div>
        <input
          type="text"
          placeholder="Search departments by name or code..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "0.6rem 1rem",
            borderRadius: 6,
            border: "1px solid #d1d5db",
            fontSize: "1rem",
            width: 280,
          }}
        />
      </div>
      {error && (
        <div style={{ color: "#b91c1c", background: "#fee2e2", padding: "0.75rem", borderRadius: 6, marginBottom: 16 }}>
          {error}
        </div>
      )}
      {loading ? (
        <div className="text-center py-4">
          <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
          Loading departments...
        </div>
      ) : filteredDepartments.length === 0 ? (
        <div style={{ color: "#888", textAlign: "center", padding: "2rem" }}>
          {searchTerm ? "No departments match your search" : "No departments found. Add one to get started."}
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {filteredDepartments.map(dep => (
            <div
              key={dep._id || dep.id}
              style={{
                background: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: 10,
                padding: "1.2rem 1rem",
                boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
                display: "flex",
                flexDirection: "column",
                gap: "0.7rem",
                position: "relative",
              }}
            >
              {/* Header with name, code, and actions */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "1.1rem", color: "#1f2937" }}>
                    {dep.name}
                  </div>
                  {dep.code && (
                    <div style={{ fontSize: "0.9rem", color: "#6b7280", marginTop: "2px" }}>
                      Code: {dep.code}
                    </div>
                  )}
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button
                    style={{
                      background: "#fff",
                      border: "1px solid #d1d5db",
                      borderRadius: 5,
                      padding: "0.3rem 0.5rem",
                      cursor: "pointer",
                    }}
                    title="Edit Department"
                    onClick={() => handleEdit(dep)}
                  >
                    <FaEdit color="#2563eb" />
                  </button>
                  <button
                    style={{
                      background: "#fff",
                      border: "1px solid #d1d5db",
                      borderRadius: 5,
                      padding: "0.3rem 0.5rem",
                      cursor: "pointer",
                    }}
                    title="Delete Department"
                    onClick={() => handleDelete(dep._id || dep.id)}
                    disabled={deleteLoading === (dep._id || dep.id)}
                  >
                    {deleteLoading === (dep._id || dep.id) ? (
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    ) : (
                      <FaTrash color="#ef4444" />
                    )}
                  </button>
                </div>
              </div>

              {/* Status Badge */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <div
                  style={{
                    background: dep.status === 'Active' ? "#dcfce7" : "#fee2e2",
                    color: dep.status === 'Active' ? "#166534" : "#991b1b",
                    padding: "0.2rem 0.6rem",
                    borderRadius: "12px",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                  }}
                >
                  {dep.status || 'Active'}
                </div>
                {dep.established && (
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.85rem", color: "#6b7280" }}>
                    <FaCalendarAlt size={12} />
                    Est. {formatDate(dep.established)}
                  </div>
                )}
              </div>

              {/* Student and Faculty Counts */}
              <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.97rem", color: "#374151" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <FaUserGraduate style={{ color: "#2563eb" }} /> Students
                  <span style={{ fontWeight: 600, marginLeft: 4 }}>
                    {dep.studentCount || 0}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <FaChalkboardTeacher style={{ color: "#22c55e" }} /> Faculty
                  <span style={{ fontWeight: 600, marginLeft: 4 }}>
                    {dep.facultyCount || 0}
                  </span>
                </div>
              </div>

              {/* Description */}
              {dep.description && (
                <div style={{ fontSize: "0.9rem", color: "#6b7280", lineHeight: "1.4" }}>
                  {dep.description.length > 100 
                    ? `${dep.description.substring(0, 100)}...` 
                    : dep.description}
                </div>
              )}

              {/* Head of Department */}
              {dep.headOfDepartment?.name && (
                <div style={{ fontSize: "0.9rem", color: "#374151" }}>
                  <strong>HOD:</strong> {dep.headOfDepartment.name}
                  {dep.headOfDepartment.email && (
                    <div style={{ fontSize: "0.85rem", color: "#6b7280", marginTop: "2px" }}>
                      <FaEnvelope size={10} style={{ marginRight: "4px" }} />
                      {dep.headOfDepartment.email}
                    </div>
                  )}
                </div>
              )}

              {/* Contact Information */}
              {(dep.contactInfo?.email || dep.contactInfo?.phone || dep.contactInfo?.location) && (
                <div style={{ fontSize: "0.85rem", color: "#6b7280" }}>
                  {dep.contactInfo.email && (
                    <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "2px" }}>
                      <FaEnvelope size={10} />
                      {dep.contactInfo.email}
                    </div>
                  )}
                  {dep.contactInfo.phone && (
                    <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "2px" }}>
                      <FaPhone size={10} />
                      {dep.contactInfo.phone}
                    </div>
                  )}
                  {dep.contactInfo.location && (
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <FaMapMarkerAlt size={10} />
                      {dep.contactInfo.location}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DepartmentList;