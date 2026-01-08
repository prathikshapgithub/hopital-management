import React, { useState, useEffect } from "react";
import { 
  fetchDepartments, 
  fetchFacultyAttendance, 
  updateFacultyAttendance, 
  deleteFacultyAttendance,
  updateLeaveApproval
} from "../../../apis/collegeApi";
import { jwtDecode } from "jwt-decode";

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

function FacultyAttendanceList() {
  const [filters, setFilters] = useState({
    department: "",
    faculty: "",
    date: "",
    fromDate: "",
    toDate: "",
    status: "",
    type: ""
  });
  const [departments, setDepartments] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  // Fetch departments on mount
  useEffect(() => {
    fetchDepartments().then(res => {
      setDepartments(res.data || []);
    }).catch(() => setDepartments([]));
  }, []);

  // Fetch attendance records
  const fetchAttendance = async (page = 1) => {
    setLoading(true);
    setError("");
    
    try {
      const params = { ...filters, page };
      const response = await fetchFacultyAttendance(params);
      setAttendance(response.data.records || []);
      setPagination(response.data.pagination || {});
    } catch (err) {
      setError("Failed to fetch attendance records. Please try again.");
      setAttendance([]);
      setPagination({});
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleSearch = () => {
    fetchAttendance(1);
  };

  const handlePageChange = (page) => {
    fetchAttendance(page);
  };

  const handleEdit = (record) => {
    setEditingId(record._id);
    setEditForm({
      status: record.status,
      remarks: record.remarks || "",
      checkInTime: record.checkInTime || "",
      checkOutTime: record.checkOutTime || "",
      workingHours: record.workingHours || 0,
      overtimeHours: record.overtimeHours || 0
    });
  };

  const handleEditSave = async (id) => {
    try {
      await updateFacultyAttendance(id, { ...editForm, updatedBy: getCurrentUserId() });
      setEditingId(null);
      setEditForm({});
      fetchAttendance(pagination.currentPage || 1);
    } catch (err) {
      setError("Failed to update attendance record.");
    }
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this attendance record?")) {
      try {
        await deleteFacultyAttendance(id);
        fetchAttendance(pagination.currentPage || 1);
      } catch (err) {
        setError("Failed to delete attendance record.");
      }
    }
  };

  const handleLeaveApproval = async (id, status) => {
    try {
      await updateLeaveApproval(id, { approvalStatus: status, approvedBy: getCurrentUserId() });
      fetchAttendance(pagination.currentPage || 1);
    } catch (err) {
      setError("Failed to update leave approval status.");
    }
  };

  const statusColors = {
    "Present": "#22c55e",
    "Absent": "#ef4444",
    "Late": "#f59e0b",
    "OD": "#8b5cf6",
    "Leave": "#06b6d4",
    "Half-Day": "#f97316",
    "Work From Home": "#10b981"
  };

  const leaveStatusColors = {
    "Pending": "#f59e0b",
    "Approved": "#22c55e",
    "Rejected": "#ef4444"
  };

  return (
    <div style={{ background: "#fff", borderRadius: 10, padding: "1.5rem", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", marginBottom: "2rem" }}>
      <div style={{ fontWeight: 700, fontSize: "1.2rem", marginBottom: "1rem" }}>Faculty Attendance Records</div>
      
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

      {/* Filters */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: 16 }}>
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Department</label>
          <select 
            value={filters.department} 
            onChange={e => handleFilterChange("department", e.target.value)}
            style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
          >
            <option value="">All Departments</option>
            {departments.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
          </select>
        </div>
        
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Status</label>
          <select 
            value={filters.status} 
            onChange={e => handleFilterChange("status", e.target.value)}
            style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
          >
            <option value="">All Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Late">Late</option>
            <option value="OD">On Duty</option>
            <option value="Leave">Leave</option>
            <option value="Half-Day">Half-Day</option>
            <option value="Work From Home">Work From Home</option>
          </select>
        </div>
        
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Type</label>
          <select 
            value={filters.type} 
            onChange={e => handleFilterChange("type", e.target.value)}
            style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
          >
            <option value="">All Types</option>
            <option value="Teaching Day">Teaching Day</option>
            <option value="Non-Teaching Day">Non-Teaching Day</option>
            <option value="Event">Event</option>
            <option value="OD">OD</option>
            <option value="Meeting">Meeting</option>
            <option value="Training">Training</option>
          </select>
        </div>
        
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>From Date</label>
          <input 
            type="date" 
            value={filters.fromDate} 
            onChange={e => handleFilterChange("fromDate", e.target.value)}
            style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
          />
        </div>
        
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>To Date</label>
          <input 
            type="date" 
            value={filters.toDate} 
            onChange={e => handleFilterChange("toDate", e.target.value)}
            style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
          />
        </div>
        
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "end" }}>
          <button 
            onClick={handleSearch}
            disabled={loading}
            style={{ 
              background: "#22c55e", 
              color: "#fff", 
              border: "none", 
              borderRadius: 6, 
              padding: "0.6rem 1.5rem", 
              fontWeight: 600, 
              fontSize: "1rem", 
              cursor: loading ? "not-allowed" : "pointer", 
              minWidth: 120,
              opacity: loading ? 0.6 : 1
            }}
          >
            {loading ? "Loading..." : "Search"}
          </button>
          
          <button 
            onClick={() => {
              setFilters({
                department: "",
                faculty: "",
                date: "",
                fromDate: "",
                toDate: "",
                status: "",
                type: ""
              });
              fetchAttendance(1);
            }}
            style={{ 
              background: "#6b7280", 
              color: "#fff", 
              border: "none", 
              borderRadius: 6, 
              padding: "0.6rem 1.5rem", 
              fontWeight: 600, 
              fontSize: "1rem", 
              cursor: "pointer", 
              minWidth: 100
            }}
          >
            Clear
          </button>
        </div>
      </div>

      {/* Attendance Records Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #e5e7eb" }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Faculty</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Department</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Date</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Type</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Status</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Check In</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Check Out</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Working Hours</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Remarks</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {attendance.length === 0 ? (
              <tr>
                <td colSpan={10} style={{ textAlign: "center", padding: "2rem", color: "#6b7280" }}>
                  {loading ? "Loading attendance records..." : "No attendance records found."}
                </td>
              </tr>
            ) : (
              attendance.map((record) => (
                <tr key={record._id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "0.75rem" }}>
                    <div style={{ fontWeight: 500 }}>{record.faculty?.name || "N/A"}</div>
                    <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>{record.faculty?.designation || "N/A"}</div>
                  </td>
                  <td style={{ padding: "0.75rem" }}>{record.department?.name || "N/A"}</td>
                  <td style={{ padding: "0.75rem" }}>
                    {new Date(record.date).toLocaleDateString()}
                  </td>
                  <td style={{ padding: "0.75rem" }}>{record.type}</td>
                  <td style={{ padding: "0.75rem" }}>
                    {editingId === record._id ? (
                      <select 
                        value={editForm.status} 
                        onChange={e => setEditForm(prev => ({ ...prev, status: e.target.value }))}
                        style={{ 
                          padding: "0.25rem 0.5rem", 
                          border: "1px solid #d1d5db", 
                          borderRadius: 4,
                          background: "#fff"
                        }}
                      >
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Late">Late</option>
                        <option value="OD">On Duty</option>
                        <option value="Leave">Leave</option>
                        <option value="Half-Day">Half-Day</option>
                        <option value="Work From Home">Work From Home</option>
                      </select>
                    ) : (
                      <span style={{ 
                        background: statusColors[record.status] || "#6b7280",
                        color: "#fff",
                        padding: "0.25rem 0.5rem",
                        borderRadius: 4,
                        fontSize: "0.875rem",
                        fontWeight: 500
                      }}>
                        {record.status}
                      </span>
                    )}
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    {editingId === record._id ? (
                      <input
                        type="time"
                        value={editForm.checkInTime}
                        onChange={e => setEditForm(prev => ({ ...prev, checkInTime: e.target.value }))}
                        style={{ 
                          padding: "0.25rem 0.5rem", 
                          border: "1px solid #d1d5db", 
                          borderRadius: 4,
                          background: "#fff"
                        }}
                      />
                    ) : (
                      <span style={{ color: "#6b7280" }}>{record.checkInTime || "-"}</span>
                    )}
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    {editingId === record._id ? (
                      <input
                        type="time"
                        value={editForm.checkOutTime}
                        onChange={e => setEditForm(prev => ({ ...prev, checkOutTime: e.target.value }))}
                        style={{ 
                          padding: "0.25rem 0.5rem", 
                          border: "1px solid #d1d5db", 
                          borderRadius: 4,
                          background: "#fff"
                        }}
                      />
                    ) : (
                      <span style={{ color: "#6b7280" }}>{record.checkOutTime || "-"}</span>
                    )}
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    {editingId === record._id ? (
                      <input
                        type="number"
                        value={editForm.workingHours}
                        onChange={e => setEditForm(prev => ({ ...prev, workingHours: parseFloat(e.target.value) || 0 }))}
                        min="0"
                        max="24"
                        step="0.5"
                        style={{ 
                          width: "60px",
                          padding: "0.25rem 0.5rem", 
                          border: "1px solid #d1d5db", 
                          borderRadius: 4,
                          background: "#fff"
                        }}
                      />
                    ) : (
                      <span style={{ color: "#6b7280" }}>{record.workingHours || 0} hrs</span>
                    )}
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    {editingId === record._id ? (
                      <input
                        type="text"
                        value={editForm.remarks}
                        onChange={e => setEditForm(prev => ({ ...prev, remarks: e.target.value }))}
                        placeholder="Enter remarks"
                        style={{ 
                          width: "100%", 
                          padding: "0.25rem 0.5rem", 
                          border: "1px solid #d1d5db", 
                          borderRadius: 4 
                        }}
                      />
                    ) : (
                      <span style={{ color: "#6b7280" }}>{record.remarks || "-"}</span>
                    )}
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    {editingId === record._id ? (
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button
                          onClick={() => handleEditSave(record._id)}
                          style={{ 
                            background: "#22c55e", 
                            color: "#fff", 
                            border: "none", 
                            borderRadius: 4, 
                            padding: "0.25rem 0.5rem", 
                            fontSize: "0.875rem", 
                            cursor: "pointer" 
                          }}
                        >
                          Save
                        </button>
                        <button
                          onClick={handleEditCancel}
                          style={{ 
                            background: "#6b7280", 
                            color: "#fff", 
                            border: "none", 
                            borderRadius: 4, 
                            padding: "0.25rem 0.5rem", 
                            fontSize: "0.875rem", 
                            cursor: "pointer" 
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button
                          onClick={() => handleEdit(record)}
                          style={{ 
                            background: "#22c55e", 
                            color: "#fff", 
                            border: "none", 
                            borderRadius: 4, 
                            padding: "0.25rem 0.5rem", 
                            fontSize: "0.875rem", 
                            cursor: "pointer" 
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(record._id)}
                          style={{ 
                            background: "#ef4444", 
                            color: "#fff", 
                            border: "none", 
                            borderRadius: 4, 
                            padding: "0.25rem 0.5rem", 
                            fontSize: "0.875rem", 
                            cursor: "pointer" 
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "1rem" }}>
          <button
            onClick={() => handlePageChange(pagination.currentPage - 1)}
            disabled={!pagination.hasPrev}
            style={{ 
              background: pagination.hasPrev ? "#22c55e" : "#d1d5db", 
              color: "#fff", 
              border: "none", 
              borderRadius: 6, 
              padding: "0.5rem 1rem", 
              cursor: pagination.hasPrev ? "pointer" : "not-allowed" 
            }}
          >
            Previous
          </button>
          
          <span style={{ 
            padding: "0.5rem 1rem", 
            background: "#f3f4f6", 
            borderRadius: 6,
            fontWeight: 500
          }}>
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>
          
          <button
            onClick={() => handlePageChange(pagination.currentPage + 1)}
            disabled={!pagination.hasNext}
            style={{ 
              background: pagination.hasNext ? "#22c55e" : "#d1d5db", 
              color: "#fff", 
              border: "none", 
              borderRadius: 6, 
              padding: "0.5rem 1rem", 
              cursor: pagination.hasNext ? "pointer" : "not-allowed" 
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default FacultyAttendanceList;