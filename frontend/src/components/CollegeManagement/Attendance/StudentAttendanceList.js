import React, { useState, useEffect } from "react";
import { 
  fetchDepartments, 
  fetchStudentAttendance, 
  updateStudentAttendance, 
  deleteStudentAttendance,
  verifyStudentAttendance
} from "../../../apis/collegeApi";
import { jwtDecode } from "jwt-decode";
import { Tooltip, OverlayTrigger } from "react-bootstrap";
import { ExclamationTriangleFill } from "react-icons/bs";

// Utility to get current user ID from JWT
function getCurrentUserId() {
  const token = localStorage.getItem("jwt");
  if (!token) return null;
  try {
    const decoded = jwtDecode(token);
    return decoded.id;
  } catch {
    return null;
  }
}

function StudentAttendanceList({ onRefresh }) {
  const [records, setRecords] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalRecords: 0,
    hasNext: false,
    hasPrev: false
  });
  const [filters, setFilters] = useState({
    department: "",
    course: "",
    year: "",
    section: "",
    subject: "",
    student: "",
    date: "",
    fromDate: "",
    toDate: "",
    status: "",
    type: "",
    period: "",
    semester: "",
    academicYear: "",
    isVerified: ""
  });
  const [editingRecord, setEditingRecord] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  const statusOptions = [
    { value: "Present", label: "Present", color: "#22c55e" },
    { value: "Absent", label: "Absent", color: "#ef4444" },
    { value: "Late", label: "Late", color: "#f59e0b" },
    { value: "OD", label: "On Duty", color: "#8b5cf6" },
    { value: "Leave", label: "Leave", color: "#06b6d4" },
    { value: "Half-Day", label: "Half-Day", color: "#f97316" },
    { value: "Sick Leave", label: "Sick Leave", color: "#ec4899" },
    { value: "Casual Leave", label: "Casual Leave", color: "#14b8a6" }
  ];

  const attendanceTypes = ["Lecture", "Lab", "Tutorial", "Exam", "Event", "Practical", "Seminar", "Workshop"];
  const periods = ["1st Period", "2nd Period", "3rd Period", "4th Period", "5th Period", "6th Period", "7th Period", "8th Period"];

  // Fetch departments on mount
  useEffect(() => {
    fetchDepartments().then(res => {
      setDepartments(res.data || []);
    }).catch(() => setDepartments([]));
  }, []);

  // Fetch attendance records
  const fetchRecords = async (page = 1) => {
    setLoading(true);
    setError("");
    
    try {
      const params = {
        ...filters,
        page,
        limit: 20
      };

      // Remove empty filters
      Object.keys(params).forEach(key => {
        if (params[key] === "" || params[key] === undefined) {
          delete params[key];
        }
      });

      const response = await fetchStudentAttendance(params);
      setRecords(response.data.records || []);
      setPagination(response.data.pagination || {
        currentPage: 1,
        totalPages: 1,
        totalRecords: 0,
        hasNext: false,
        hasPrev: false
      });
    } catch (err) {
      setError("Failed to fetch attendance records. Please try again.");
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch records when filters change
  useEffect(() => {
    fetchRecords(1);
  }, [filters]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handlePageChange = (page) => {
    fetchRecords(page);
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    setShowEditModal(true);
  };

  const handleUpdate = async (updatedData) => {
    try {
      await updateStudentAttendance(editingRecord._id, updatedData);
      setSuccess("Attendance record updated successfully!");
      setShowEditModal(false);
      setEditingRecord(null);
      fetchRecords(pagination.currentPage);
      if (onRefresh) onRefresh();
    } catch (err) {
      setError("Failed to update attendance record. Please try again.");
    }
  };

  const handleDelete = async (recordId) => {
    if (!window.confirm("Are you sure you want to delete this attendance record?")) {
      return;
    }

    try {
      await deleteStudentAttendance(recordId);
      setSuccess("Attendance record deleted successfully!");
      fetchRecords(pagination.currentPage);
      if (onRefresh) onRefresh();
    } catch (err) {
      setError("Failed to delete attendance record. Please try again.");
    }
  };

  const handleVerify = async (recordId) => {
    try {
      await verifyStudentAttendance(recordId, {
        verifiedBy: getCurrentUserId() // Use actual user ID
      });
      setSuccess("Attendance record verified successfully!");
      fetchRecords(pagination.currentPage);
      if (onRefresh) onRefresh();
    } catch (err) {
      setError("Failed to verify attendance record. Please try again.");
    }
  };

  const clearFilters = () => {
    setFilters({
      department: "",
      course: "",
      year: "",
      section: "",
      subject: "",
      student: "",
      date: "",
      fromDate: "",
      toDate: "",
      status: "",
      type: "",
      period: "",
      semester: "",
      academicYear: "",
      isVerified: ""
    });
  };

  const getStatusColor = (status) => {
    const option = statusOptions.find(opt => opt.value === status);
    return option ? option.color : "#6b7280";
  };

  return (
    <div style={{ background: "#fff", borderRadius: 10, padding: "1.5rem", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", marginBottom: "2rem" }}>
      <div style={{ fontWeight: 700, fontSize: "1.2rem", marginBottom: "1rem" }}>Student Attendance Records</div>
      
      {error && (
        <div style={{ 
          background: "#fef2f2", 
          border: "1px solid #fecaca", 
          color: "#dc2626", 
          padding: "0.75rem", 
          borderRadius: 6, 
          marginBottom: "1rem" 
        }}>
          {error}
        </div>
      )}
      
      {success && (
        <div style={{ 
          background: "#f0fdf4", 
          border: "1px solid #bbf7d0", 
          color: "#16a34a", 
          padding: "0.75rem", 
          borderRadius: 6, 
          marginBottom: "1rem" 
        }}>
          {success}
        </div>
      )}

      {/* Filters */}
      <div style={{ 
        background: "#f8fafc", 
        padding: "1rem", 
        borderRadius: 8, 
        marginBottom: "1rem",
        border: "1px solid #e2e8f0"
      }}>
        <div style={{ fontWeight: 600, marginBottom: "0.5rem" }}>Filters</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "0.75rem", marginBottom: "1rem" }}>
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontSize: "0.875rem", fontWeight: 500 }}>Department</label>
            <select 
              value={filters.department} 
              onChange={e => handleFilterChange("department", e.target.value)}
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 4, fontSize: "0.875rem" }}
            >
              <option value="">All Departments</option>
              {departments.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
            </select>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontSize: "0.875rem", fontWeight: 500 }}>Course</label>
            <select 
              value={filters.course} 
              onChange={e => handleFilterChange("course", e.target.value)}
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 4, fontSize: "0.875rem" }}
            >
              <option value="">All Courses</option>
              <option value="B.Tech">B.Tech</option>
              <option value="M.Tech">M.Tech</option>
              <option value="BBA">BBA</option>
              <option value="MBA">MBA</option>
              <option value="BCA">BCA</option>
              <option value="MCA">MCA</option>
            </select>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontSize: "0.875rem", fontWeight: 500 }}>Year</label>
            <select 
              value={filters.year} 
              onChange={e => handleFilterChange("year", e.target.value)}
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 4, fontSize: "0.875rem" }}
            >
              <option value="">All Years</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontSize: "0.875rem", fontWeight: 500 }}>Section</label>
            <select 
              value={filters.section} 
              onChange={e => handleFilterChange("section", e.target.value)}
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 4, fontSize: "0.875rem" }}
            >
              <option value="">All Sections</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontSize: "0.875rem", fontWeight: 500 }}>Status</label>
            <select 
              value={filters.status} 
              onChange={e => handleFilterChange("status", e.target.value)}
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 4, fontSize: "0.875rem" }}
            >
              <option value="">All Status</option>
              {statusOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontSize: "0.875rem", fontWeight: 500 }}>Type</label>
            <select 
              value={filters.type} 
              onChange={e => handleFilterChange("type", e.target.value)}
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 4, fontSize: "0.875rem" }}
            >
              <option value="">All Types</option>
              {attendanceTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontSize: "0.875rem", fontWeight: 500 }}>Date</label>
            <input 
              type="date" 
              value={filters.date} 
              onChange={e => handleFilterChange("date", e.target.value)}
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 4, fontSize: "0.875rem" }}
            />
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontSize: "0.875rem", fontWeight: 500 }}>Verified</label>
            <select 
              value={filters.isVerified} 
              onChange={e => handleFilterChange("isVerified", e.target.value)}
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 4, fontSize: "0.875rem" }}
            >
              <option value="">All</option>
              <option value="true">Verified</option>
              <option value="false">Not Verified</option>
            </select>
          </div>
        </div>
        
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            onClick={clearFilters}
            style={{
              background: "#6b7280",
              color: "white",
              padding: "0.5rem 1rem",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
              fontSize: "0.875rem"
            }}
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Records Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #e5e7eb" }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600, fontSize: "0.875rem" }}>Student</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600, fontSize: "0.875rem" }}>Class</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600, fontSize: "0.875rem" }}>Subject</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600, fontSize: "0.875rem" }}>Date</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600, fontSize: "0.875rem" }}>Type</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600, fontSize: "0.875rem" }}>Status</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600, fontSize: "0.875rem" }}>Period</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600, fontSize: "0.875rem" }}>Verified</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600, fontSize: "0.875rem" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={9} style={{ textAlign: "center", padding: "2rem", color: "#6b7280" }}>
                  Loading...
                </td>
              </tr>
            ) : records.length === 0 ? (
              <tr>
                <td colSpan={9} style={{ textAlign: "center", padding: "2rem", color: "#6b7280" }}>
                  No attendance records found.
                </td>
              </tr>
            ) : (
              records.map((record, index) => (
                <tr key={record._id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "0.75rem" }}>
                    <div style={{ fontWeight: 500 }}>{record.student?.name || "N/A"}</div>
                    <div style={{ color: "#6b7280", fontSize: "0.75rem" }}>Roll: {record.student?.rollNumber || "N/A"}</div>
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    <div>{record.course} {record.year}</div>
                    <div style={{ color: "#6b7280", fontSize: "0.75rem" }}>Section {record.section}</div>
                  </td>
                  <td style={{ padding: "0.75rem" }}>{record.subject}</td>
                  <td style={{ padding: "0.75rem" }}>
                    {new Date(record.date).toLocaleDateString()}
                  </td>
                  <td style={{ padding: "0.75rem" }}>{record.type}</td>
                  <td style={{ padding: "0.75rem" }}>
                    <span style={{ 
                      background: getStatusColor(record.status) + "20", 
                      color: getStatusColor(record.status),
                      padding: "0.25rem 0.5rem", 
                      borderRadius: 4,
                      fontSize: "0.75rem",
                      fontWeight: 600
                    }}>
                      {record.status}
                    </span>
                  </td>
                  <td style={{ padding: "0.75rem" }}>{record.period || "N/A"}</td>
                  <td style={{ padding: "0.75rem" }}>
                    {record.isVerified ? (
                      <span style={{ 
                        background: "#f0fdf4", 
                        color: "#16a34a",
                        padding: "0.25rem 0.5rem", 
                        borderRadius: 4,
                        fontSize: "0.75rem",
                        fontWeight: 600
                      }}>
                        ✓ Verified
                      </span>
                    ) : (
                      <span style={{ 
                        background: "#fef3c7", 
                        color: "#d97706",
                        padding: "0.25rem 0.5rem", 
                        borderRadius: 4,
                        fontSize: "0.75rem",
                        fontWeight: 600
                      }}>
                        Pending
                      </span>
                    )}
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    <div style={{ display: "flex", gap: "0.25rem" }}>
                      <button
                        onClick={() => handleEdit(record)}
                        style={{
                          background: "#2563eb",
                          color: "white",
                          border: "none",
                          borderRadius: 4,
                          padding: "0.25rem 0.5rem",
                          cursor: "pointer",
                          fontSize: "0.75rem"
                        }}
                      >
                        Edit
                      </button>
                      {!record.isVerified && (
                        <button
                          onClick={() => handleVerify(record._id)}
                          style={{
                            background: "#22c55e",
                            color: "white",
                            border: "none",
                            borderRadius: 4,
                            padding: "0.25rem 0.5rem",
                            cursor: "pointer",
                            fontSize: "0.75rem"
                          }}
                        >
                          Verify
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(record._id)}
                        style={{
                          background: "#ef4444",
                          color: "white",
                          border: "none",
                          borderRadius: 4,
                          padding: "0.25rem 0.5rem",
                          cursor: "pointer",
                          fontSize: "0.75rem"
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center", 
          marginTop: "1rem",
          padding: "1rem",
          background: "#f8fafc",
          borderRadius: 8
        }}>
          <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
            Showing {((pagination.currentPage - 1) * 20) + 1} to {Math.min(pagination.currentPage * 20, pagination.totalRecords)} of {pagination.totalRecords} records
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              onClick={() => handlePageChange(pagination.currentPage - 1)}
              disabled={!pagination.hasPrev}
              style={{
                background: pagination.hasPrev ? "#2563eb" : "#9ca3af",
                color: "white",
                border: "none",
                borderRadius: 4,
                padding: "0.5rem 1rem",
                cursor: pagination.hasPrev ? "pointer" : "not-allowed",
                fontSize: "0.875rem"
              }}
            >
              Previous
            </button>
            <span style={{ 
              padding: "0.5rem 1rem", 
              background: "#e5e7eb", 
              borderRadius: 4,
              fontSize: "0.875rem"
            }}>
              Page {pagination.currentPage} of {pagination.totalPages}
            </span>
            <button
              onClick={() => handlePageChange(pagination.currentPage + 1)}
              disabled={!pagination.hasNext}
              style={{
                background: pagination.hasNext ? "#2563eb" : "#9ca3af",
                color: "white",
                border: "none",
                borderRadius: 4,
                padding: "0.5rem 1rem",
                cursor: pagination.hasNext ? "pointer" : "not-allowed",
                fontSize: "0.875rem"
              }}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editingRecord && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000
        }}>
          <div style={{
            background: "white",
            padding: "2rem",
            borderRadius: 8,
            width: "90%",
            maxWidth: "500px",
            maxHeight: "80vh",
            overflowY: "auto"
          }}>
            <div style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "1rem" }}>
              Edit Attendance Record
            </div>
            
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600 }}>Status</label>
              <select
                value={editingRecord.status}
                onChange={e => setEditingRecord(prev => ({ ...prev, status: e.target.value }))}
                style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 4 }}
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600 }}>Remarks</label>
              <textarea
                value={editingRecord.remarks || ""}
                onChange={e => setEditingRecord(prev => ({ ...prev, remarks: e.target.value }))}
                style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 4, minHeight: "80px" }}
                placeholder="Enter remarks..."
              />
            </div>
            
            <div style={{ display: "flex", gap: "1rem" }}>
              <button
                onClick={() => handleUpdate(editingRecord)}
                style={{
                  background: "#22c55e",
                  color: "white",
                  padding: "0.75rem 1.5rem",
                  border: "none",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontWeight: 600
                }}
              >
                Update
              </button>
              <button
                onClick={() => setShowEditModal(false)}
                style={{
                  background: "#6b7280",
                  color: "white",
                  padding: "0.75rem 1.5rem",
                  border: "none",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontWeight: 600
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentAttendanceList;