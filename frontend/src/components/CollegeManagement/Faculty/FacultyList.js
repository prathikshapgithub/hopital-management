import React, { useState, useEffect } from "react";
import { fetchFaculty, deleteFaculty } from "../../../apis/collegeApi";
import FacultyForm from "./FacultyForm";

function FacultyList() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEdit, setShowEdit] = useState(false);

  useEffect(() => {
    fetchFacultyData();
  }, []);

  const fetchFacultyData = async () => {
    try {
      setLoading(true);
      const response = await fetchFaculty();
      setFaculty(response.data);
    } catch (error) {
      console.error("Error fetching faculty:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this faculty member?")) {
      try {
        await deleteFaculty(id);
        fetchFacultyData();
      } catch (error) {
        console.error("Error deleting faculty:", error);
        alert(error.response?.data?.error || "Error deleting faculty");
      }
    }
  };

  const handleEdit = (facultyData) => {
    setEditData(facultyData);
    setShowEdit(true);
  };

  const handleEditSuccess = () => {
    setShowEdit(false);
    setEditData(null);
    fetchFacultyData();
  };

  const handleEditCancel = () => {
    setShowEdit(false);
    setEditData(null);
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <div style={{ fontSize: "1.1rem", color: "#6b7280" }}>Loading faculty data...</div>
      </div>
    );
  }

  if (faculty.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <div style={{ fontSize: "1.1rem", color: "#6b7280" }}>No faculty members found.</div>
      </div>
    );
  }

  return (
    <div>
      {/* Edit Faculty Modal */}
      {showEdit && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "2rem"
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 10,
              padding: "2rem",
              maxWidth: 800,
              width: "100%",
              maxHeight: "90vh",
              overflow: "auto"
            }}
          >
            <div style={{ fontWeight: 600, fontSize: "1.2rem", color: "#2563eb", marginBottom: "1rem" }}>
              Edit Faculty Member
            </div>
            <FacultyForm
              editData={editData}
              onSuccess={handleEditSuccess}
              onCancel={handleEditCancel}
              showCancel
            />
          </div>
        </div>
      )}

      {/* Faculty Table */}
      <div
        style={{
          background: "#fff",
          borderRadius: 10,
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            background: "#f9fafb",
            padding: "1rem 1.5rem",
            borderBottom: "1px solid #e5e7eb",
            fontWeight: 600,
            fontSize: "1.1rem",
            color: "#374151"
          }}
        >
          Faculty Members ({faculty.length})
        </div>
        
        <div style={{ overflow: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f9fafb" }}>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>
                  Name
                </th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>
                  Department
                </th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>
                  Designation
                </th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>
                  Email
                </th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>
                  Phone
                </th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>
                  Status
                </th>
                <th style={{ padding: "1rem", textAlign: "center", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {faculty.map((member) => (
                <tr key={member._id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "1rem", borderBottom: "1px solid #f3f4f6" }}>
                    <div>
                      <div style={{ fontWeight: 600, color: "#111827" }}>{member.name}</div>
                      <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                        {member.qualification} • {member.specialization}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid #f3f4f6" }}>
                    <span style={{ 
                      background: "#e8f0fe", 
                      color: "#2563eb", 
                      padding: "0.25rem 0.75rem", 
                      borderRadius: 20, 
                      fontSize: "0.875rem",
                      fontWeight: 500
                    }}>
                      {member.department?.name || "N/A"}
                    </span>
                  </td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid #f3f4f6" }}>
                    <div style={{ fontWeight: 500, color: "#374151" }}>{member.designation}</div>
                    <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                      {member.experience} years exp.
                    </div>
                  </td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid #f3f4f6" }}>
                    <div style={{ color: "#2563eb" }}>{member.email}</div>
                  </td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid #f3f4f6" }}>
                    <div style={{ color: "#374151" }}>{member.phone}</div>
                  </td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid #f3f4f6" }}>
                    <span style={{ 
                      background: member.status === "Active" ? "#dcfce7" : member.status === "On Leave" ? "#fef3c7" : "#fee2e2",
                      color: member.status === "Active" ? "#166534" : member.status === "On Leave" ? "#92400e" : "#991b1b",
                      padding: "0.25rem 0.75rem", 
                      borderRadius: 20, 
                      fontSize: "0.875rem",
                      fontWeight: 500
                    }}>
                      {member.status}
                    </span>
                  </td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid #f3f4f6", textAlign: "center" }}>
                    <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center" }}>
                      <button
                        onClick={() => handleEdit(member)}
                        style={{
                          background: "#2563eb",
                          color: "#fff",
                          border: "none",
                          borderRadius: 4,
                          padding: "0.5rem 1rem",
                          fontSize: "0.875rem",
                          cursor: "pointer",
                          fontWeight: 500
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(member._id)}
                        style={{
                          background: "#dc2626",
                          color: "#fff",
                          border: "none",
                          borderRadius: 4,
                          padding: "0.5rem 1rem",
                          fontSize: "0.875rem",
                          cursor: "pointer",
                          fontWeight: 500
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default FacultyList; 