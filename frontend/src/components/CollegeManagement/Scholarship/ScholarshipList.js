import React, { useState, useEffect } from "react";
import { fetchScholarships, deleteScholarship, getScholarshipStats } from "../../../apis/collegeApi";
import { FaTrash, FaUserGraduate, FaEdit, FaEye, FaCalendarAlt, FaUsers, FaFileAlt, FaCheckCircle, FaClock, FaTimesCircle } from "react-icons/fa";

const typeColors = {
  "Merit-Based": "#a5b4fc",
  "Need-Based": "#bbf7d0",
  "Sports": "#fbbf24",
  "Academic Excellence": "#c4b5fd",
  "Minority": "#fecaca",
  "International": "#fde68a",
  "Research": "#a7f3d0",
  "Leadership": "#fbcfe8",
  "Arts": "#fef3c7",
  "Other": "#e5e7eb"
};

const statusColors = {
  "Active": "#bbf7d0",
  "Inactive": "#fecaca",
  "Closed": "#f3f4f6",
  "Under Review": "#fef3c7"
};

const applicationStatusColors = {
  "Pending": "#fef3c7",
  "Under Review": "#dbeafe",
  "Shortlisted": "#fef3c7",
  "Approved": "#bbf7d0",
  "Rejected": "#fecaca",
  "Waitlisted": "#f3e8ff"
};

function ScholarshipList({ onEdit, onView }) {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [stats, setStats] = useState(null);
  const [selectedScholarship, setSelectedScholarship] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const loadScholarships = () => {
    setLoading(true);
    Promise.all([fetchScholarships(), getScholarshipStats()])
      .then(([scholarshipsRes, statsRes]) => {
        setScholarships(Array.isArray(scholarshipsRes.data) ? scholarshipsRes.data : []);
        setStats(statsRes.data);
        setLoading(false);
      })
      .catch(() => {
        setScholarships([]);
        setStats(null);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadScholarships();
  }, []);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteScholarship(id);
      loadScholarships();
    } catch (error) {
      console.error("Error deleting scholarship:", error);
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleViewDetails = (scholarship) => {
    setSelectedScholarship(scholarship);
    setShowDetails(true);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Not set";
    return new Date(dateString).toLocaleDateString();
  };

  const getApplicationStatusCount = (applications, status) => {
    return applications?.filter(app => app.status === status).length || 0;
  };

  return (
    <div style={{ marginTop: "2rem" }}>
      {/* Statistics Cards */}
      {stats && (
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
          gap: "1rem", 
          marginBottom: "2rem" 
        }}>
          <div style={{
            background: "#f0fdf4",
            borderRadius: 8,
            padding: "1rem",
            textAlign: "center",
            border: "1px solid #bbf7d0"
          }}>
            <div style={{ fontSize: "1.5rem", fontWeight: 600, color: "#16a34a" }}>
              {stats.totalScholarships}
            </div>
            <div style={{ color: "#64748b", fontSize: "0.9rem" }}>Total Scholarships</div>
          </div>
          <div style={{
            background: "#f0f9ff",
            borderRadius: 8,
            padding: "1rem",
            textAlign: "center",
            border: "1px solid #bae6fd"
          }}>
            <div style={{ fontSize: "1.5rem", fontWeight: 600, color: "#2563eb" }}>
              {stats.activeScholarships}
            </div>
            <div style={{ color: "#64748b", fontSize: "0.9rem" }}>Active Programs</div>
          </div>
          <div style={{
            background: "#fef3c7",
            borderRadius: 8,
            padding: "1rem",
            textAlign: "center",
            border: "1px solid #fbbf24"
          }}>
            <div style={{ fontSize: "1.5rem", fontWeight: 600, color: "#d97706" }}>
              {stats.pendingApplications}
            </div>
            <div style={{ color: "#64748b", fontSize: "0.9rem" }}>Pending Applications</div>
          </div>
          <div style={{
            background: "#fdf2f8",
            borderRadius: 8,
            padding: "1rem",
            textAlign: "center",
            border: "1px solid #fbcfe8"
          }}>
            <div style={{ fontSize: "1.5rem", fontWeight: 600, color: "#ec4899" }}>
              ${stats.totalDistributed?.toLocaleString() || 0}
            </div>
            <div style={{ color: "#64748b", fontSize: "0.9rem" }}>Total Distributed</div>
          </div>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", padding: "2rem" }}>Loading...</div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {scholarships.map((scholarship) => (
            <div
              key={scholarship._id}
              style={{
                background: "#fff",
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
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: "1.1rem", marginBottom: "0.3rem" }}>
                    {scholarship.name}
                  </div>
                  <div style={{ fontSize: "0.9rem", color: "#6b7280", marginBottom: "0.5rem" }}>
                    Code: {scholarship.code}
                  </div>
                  {scholarship.description && (
                    <div style={{ fontSize: "0.9rem", color: "#374151", lineHeight: "1.4" }}>
                      {scholarship.description.length > 100 
                        ? `${scholarship.description.substring(0, 100)}...` 
                        : scholarship.description}
                    </div>
                  )}
                </div>
                <div style={{ display: "flex", gap: "0.3rem" }}>
                  <button
                    style={{
                      background: "#fff",
                      border: "1px solid #d1d5db",
                      borderRadius: 5,
                      padding: "0.3rem 0.5rem",
                      cursor: "pointer",
                    }}
                    title="View Details"
                    onClick={() => handleViewDetails(scholarship)}
                  >
                    <FaEye color="#6b7280" />
                  </button>
                  <button
                    style={{
                      background: "#fff",
                      border: "1px solid #d1d5db",
                      borderRadius: 5,
                      padding: "0.3rem 0.5rem",
                      cursor: "pointer",
                    }}
                    title="Edit"
                    onClick={() => onEdit && onEdit(scholarship)}
                  >
                    <FaEdit color="#3b82f6" />
                  </button>
                  <button
                    style={{
                      background: "#fff",
                      border: "1px solid #fca5a5",
                      borderRadius: 5,
                      padding: "0.3rem 0.5rem",
                      cursor: "pointer",
                    }}
                    title="Delete"
                    onClick={() => handleDelete(scholarship._id)}
                    disabled={deleteLoading === scholarship._id}
                  >
                    {deleteLoading === scholarship._id ? (
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    ) : (
                      <FaTrash color="#ef4444" />
                    )}
                  </button>
                </div>
              </div>

              {/* Financial Information */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#16a34a", fontWeight: 600, fontSize: "1.1rem" }}>
                  ${scholarship.amount?.toLocaleString() || "-"}
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <span
                    style={{
                      background: typeColors[scholarship.type] || "#e5e7eb",
                      color: "#222",
                      borderRadius: 6,
                      padding: "0.2rem 0.7rem",
                      fontWeight: 500,
                      fontSize: "0.8rem",
                    }}
                  >
                    {scholarship.type}
                  </span>
                  <span
                    style={{
                      background: statusColors[scholarship.status] || "#e5e7eb",
                      color: "#222",
                      borderRadius: 6,
                      padding: "0.2rem 0.7rem",
                      fontWeight: 500,
                      fontSize: "0.8rem",
                    }}
                  >
                    {scholarship.status}
                  </span>
                </div>
              </div>

              {/* Key Metrics */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", fontSize: "0.9rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#2563eb" }}>
                  <FaUserGraduate size={12} />
                  <span>Recipients: {scholarship.recipientCount || 0}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#7c3aed" }}>
                  <FaFileAlt size={12} />
                  <span>Applications: {scholarship.applicationCount || 0}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#059669" }}>
                  <FaCheckCircle size={12} />
                  <span>Approved: {getApplicationStatusCount(scholarship.applications, 'Approved')}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#dc2626" }}>
                  <FaTimesCircle size={12} />
                  <span>Rejected: {getApplicationStatusCount(scholarship.applications, 'Rejected')}</span>
                </div>
              </div>

              {/* Application Dates */}
              {(scholarship.applicationStartDate || scholarship.applicationDeadline) && (
                <div style={{ fontSize: "0.85rem", color: "#6b7280" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: "0.2rem" }}>
                    <FaCalendarAlt size={10} />
                    <span>Start: {formatDate(scholarship.applicationStartDate)}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <FaCalendarAlt size={10} />
                    <span>Deadline: {formatDate(scholarship.applicationDeadline)}</span>
                  </div>
                </div>
              )}

              {/* Eligibility Summary */}
              {scholarship.eligibilityCriteria && (
                <div style={{ fontSize: "0.85rem", color: "#6b7280" }}>
                  <div style={{ fontWeight: 500, marginBottom: "0.3rem" }}>Eligibility:</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
                    {scholarship.eligibilityCriteria.minimumGPA && (
                      <span style={{ background: "#f3f4f6", padding: "0.1rem 0.4rem", borderRadius: 4 }}>
                        GPA ≥ {scholarship.eligibilityCriteria.minimumGPA}
                      </span>
                    )}
                    {scholarship.eligibilityCriteria.minimumPercentage && (
                      <span style={{ background: "#f3f4f6", padding: "0.1rem 0.4rem", borderRadius: 4 }}>
                        {scholarship.eligibilityCriteria.minimumPercentage}%
                      </span>
                    )}
                    {scholarship.eligibilityCriteria.gender !== 'Any' && (
                      <span style={{ background: "#f3f4f6", padding: "0.1rem 0.4rem", borderRadius: 4 }}>
                        {scholarship.eligibilityCriteria.gender}
                      </span>
                    )}
                    {scholarship.eligibilityCriteria.departments?.length > 0 && (
                      <span style={{ background: "#f3f4f6", padding: "0.1rem 0.4rem", borderRadius: 4 }}>
                        {scholarship.eligibilityCriteria.departments.length} Dept(s)
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Total Distributed */}
              <div style={{ 
                color: "#64748b", 
                fontWeight: 500, 
                fontSize: "0.9rem",
                paddingTop: "0.5rem",
                borderTop: "1px solid #f3f4f6"
              }}>
                Total Distributed: <span style={{ fontWeight: 700, color: "#16a34a" }}>
                  ${scholarship.totalDistributed?.toLocaleString() || scholarship.amount?.toLocaleString() || "0"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Scholarship Details Modal */}
      {showDetails && selectedScholarship && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            background: "#fff",
            borderRadius: 10,
            padding: "2rem",
            maxWidth: "800px",
            maxHeight: "90vh",
            overflow: "auto",
            width: "90%"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h3 style={{ margin: 0 }}>{selectedScholarship.name}</h3>
              <button
                onClick={() => setShowDetails(false)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "1.5rem",
                  cursor: "pointer",
                  color: "#6b7280"
                }}
              >
                ×
              </button>
            </div>
            
            {/* Scholarship Details Content */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
              <div>
                <h4>Basic Information</h4>
                <p><strong>Code:</strong> {selectedScholarship.code}</p>
                <p><strong>Type:</strong> {selectedScholarship.type}</p>
                <p><strong>Amount:</strong> ${selectedScholarship.amount?.toLocaleString()}</p>
                <p><strong>Duration:</strong> {selectedScholarship.duration}</p>
                <p><strong>Status:</strong> {selectedScholarship.status}</p>
                {selectedScholarship.description && (
                  <p><strong>Description:</strong> {selectedScholarship.description}</p>
                )}
              </div>
              
              <div>
                <h4>Application Process</h4>
                <p><strong>Start Date:</strong> {formatDate(selectedScholarship.applicationStartDate)}</p>
                <p><strong>Deadline:</strong> {formatDate(selectedScholarship.applicationDeadline)}</p>
                <p><strong>Requires Interview:</strong> {selectedScholarship.requiresInterview ? "Yes" : "No"}</p>
                <p><strong>Requires Essay:</strong> {selectedScholarship.requiresEssay ? "Yes" : "No"}</p>
                {selectedScholarship.essayTopic && (
                  <p><strong>Essay Topic:</strong> {selectedScholarship.essayTopic}</p>
                )}
              </div>
            </div>

            {/* Applications Summary */}
            {selectedScholarship.applications?.length > 0 && (
              <div style={{ marginTop: "1.5rem" }}>
                <h4>Applications ({selectedScholarship.applications.length})</h4>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  {['Pending', 'Under Review', 'Shortlisted', 'Approved', 'Rejected', 'Waitlisted'].map(status => {
                    const count = getApplicationStatusCount(selectedScholarship.applications, status);
                    if (count === 0) return null;
                    return (
                      <span
                        key={status}
                        style={{
                          background: applicationStatusColors[status],
                          color: "#222",
                          borderRadius: 6,
                          padding: "0.3rem 0.8rem",
                          fontWeight: 500,
                          fontSize: "0.9rem",
                        }}
                      >
                        {status}: {count}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recipients Summary */}
            {selectedScholarship.recipients?.length > 0 && (
              <div style={{ marginTop: "1.5rem" }}>
                <h4>Recipients ({selectedScholarship.recipients.length})</h4>
                <div style={{ 
                  background: "#f8fafc", 
                  padding: "1rem", 
                  borderRadius: 8,
                  maxHeight: "200px",
                  overflow: "auto"
                }}>
                  {selectedScholarship.recipients.map((recipient, index) => (
                    <div key={index} style={{ 
                      display: "flex", 
                      justifyContent: "space-between", 
                      alignItems: "center",
                      padding: "0.5rem 0",
                      borderBottom: index < selectedScholarship.recipients.length - 1 ? "1px solid #e2e8f0" : "none"
                    }}>
                      <div>
                        <div style={{ fontWeight: 500 }}>
                          {recipient.student?.studentName || "Unknown Student"}
                        </div>
                        <div style={{ fontSize: "0.9rem", color: "#6b7280" }}>
                          {recipient.student?.studentId} • {recipient.academicYear}
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontWeight: 600, color: "#16a34a" }}>
                          ${recipient.amount?.toLocaleString()}
                        </div>
                        <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                          {recipient.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ScholarshipList; 