import React, { useEffect, useState } from "react";
import { 
  fetchDepartments, 
  getFacultyByDepartmentForAttendance, 
  markBulkFacultyAttendance,
  fetchUniqueCourses,
  fetchUniqueYears,
  fetchUniqueSections,
  fetchUniqueSubjects
} from "../../../apis/collegeApi";
import { jwtDecode } from "jwt-decode";

const attendanceTypes = ["Teaching Day", "Non-Teaching Day", "Event", "OD", "Meeting", "Training", "Conference", "Workshop", "Seminar"];
const statusOptions = [
  { value: "Present", label: "Present", color: "#22c55e" },
  { value: "Absent", label: "Absent", color: "#ef4444" },
  { value: "Late", label: "Late", color: "#f59e0b" },
  { value: "OD", label: "On Duty", color: "#8b5cf6" },
  { value: "Leave", label: "Leave", color: "#06b6d4" },
  { value: "Half-Day", label: "Half-Day", color: "#f97316" },
  { value: "Work From Home", label: "Work From Home", color: "#10b981" },
  { value: "Sick Leave", label: "Sick Leave", color: "#ec4899" },
  { value: "Casual Leave", label: "Casual Leave", color: "#14b8a6" }
];
const leaveTypes = [
  "Casual Leave", "Sick Leave", "Earned Leave", "Maternity Leave", "Paternity Leave", "Medical Leave", "Other"
];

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

function FacultyAttendanceForm({ onSuccess, onCancel, showCancel }) {
  const [form, setForm] = useState({
    department: "",
    date: new Date().toISOString().split('T')[0],
    type: "Teaching Day",
    period: "Full Day",
    roomNumber: ""
  });
  const [departments, setDepartments] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [periods, setPeriods] = useState(["Morning", "Afternoon", "Full Day", "Evening"]);

  // Fetch departments on mount
  useEffect(() => {
    fetchDepartments().then(res => {
      setDepartments(res.data || []);
    }).catch(() => setDepartments([]));
  }, []);

  // Fetch faculty for the selected department
  const fetchFaculty = async () => {
    if (!form.department || !form.date) {
      setError("Please select department and date before fetching faculty");
      return;
    }

    setFetching(true);
    setError("");
    try {
      const response = await getFacultyByDepartmentForAttendance(form.department, {
        date: form.date,
        type: form.type
      });
      const facList = response.data || [];
      setFaculty(facList);
      setAttendance(facList.map(f => ({ 
        facultyId: f._id, 
        status: f.existingAttendance ? f.existingAttendance.status : "Present", 
        remarks: f.existingAttendance ? f.existingAttendance.remarks : "",
        facultyName: f.name,
        designation: f.designation,
        checkInTime: f.existingAttendance ? f.existingAttendance.checkInTime : "",
        checkOutTime: f.existingAttendance ? f.existingAttendance.checkOutTime : "",
        isLate: false,
        lateMinutes: 0,
        workingHours: 8,
        overtimeHours: 0,
        leaveType: "",
        leaveReason: "",
        workDescription: "",
        tasksCompleted: []
      })));
    } catch (err) {
      setError("Failed to fetch faculty for department.");
      setFaculty([]);
      setAttendance([]);
    } finally {
      setFetching(false);
    }
  };

  const handleFormChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setError("");
    setSuccess("");
  };

  const handleAttendanceChange = (facultyId, field, value) => {
    setAttendance(prev =>
      prev.map(a =>
        a.facultyId === facultyId ? { ...a, [field]: value } : a
      )
    );
  };

  const markAll = (status) => {
    setAttendance(prev => prev.map(a => ({ ...a, status })));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    
    if (faculty.length === 0) {
      setError("Please fetch faculty first");
      return;
    }

    if (!form.department || !form.date) {
      setError("Please fill all required fields");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const attendanceData = {
        department: form.department,
        date: form.date,
        type: form.type,
        period: form.period,
        roomNumber: form.roomNumber,
        attendance: attendance,
        markedBy: getCurrentUserId() // Use actual user ID
      };

      await markBulkFacultyAttendance(attendanceData);
      
      setSuccess("Faculty attendance marked successfully!");
      setFaculty([]);
      setAttendance([]);
      setForm({ 
        department: "", 
        date: new Date().toISOString().split('T')[0], 
        type: "Teaching Day",
        period: "Full Day",
        roomNumber: ""
      });
      
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to submit attendance. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const canFetchFaculty = form.department && form.date && form.type;

  return (
    <div style={{ background: "#fff", borderRadius: 10, padding: "1.5rem", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", marginBottom: "2rem" }}>
      <div style={{ fontWeight: 700, fontSize: "1.2rem", marginBottom: "1rem" }}>Mark Faculty Attendance</div>
      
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

      <form onSubmit={handleSubmit} style={{ width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: 16 }}>
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Department *</label>
            <select 
              value={form.department} 
              onChange={e => handleFormChange("department", e.target.value)} 
              required
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
            >
              <option value="">Select Department</option>
              {departments.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
            </select>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Date *</label>
            <input 
              type="date" 
              value={form.date} 
              onChange={e => handleFormChange("date", e.target.value)} 
              required
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
            />
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Type *</label>
            <select 
              value={form.type} 
              onChange={e => handleFormChange("type", e.target.value)} 
              required
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
            >
              {attendanceTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Period</label>
            <select 
              value={form.period} 
              onChange={e => handleFormChange("period", e.target.value)} 
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
            >
              {periods.map(period => <option key={period} value={period}>{period}</option>)}
            </select>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Room Number</label>
            <input 
              type="text" 
              value={form.roomNumber} 
              onChange={e => handleFormChange("roomNumber", e.target.value)} 
              placeholder="Enter room number"
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
            />
          </div>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <button
            type="button"
            onClick={fetchFaculty}
            disabled={!canFetchFaculty || fetching}
            style={{
              background: canFetchFaculty ? "#22c55e" : "#9ca3af",
              color: "white",
              padding: "0.75rem 1.5rem",
              border: "none",
              borderRadius: 6,
              cursor: canFetchFaculty ? "pointer" : "not-allowed",
              fontWeight: 600
            }}
          >
            {fetching ? "Fetching..." : "Fetch Faculty"}
          </button>
        </div>

        {faculty.length > 0 && (
          <>
            <div style={{ marginBottom: "1rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => markAll("Present")}
                style={{
                  background: "#22c55e",
                  color: "white",
                  padding: "0.5rem 1rem",
                  border: "none",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: "0.875rem"
                }}
              >
                Mark All Present
              </button>
              <button
                type="button"
                onClick={() => markAll("Absent")}
                style={{
                  background: "#ef4444",
                  color: "white",
                  padding: "0.5rem 1rem",
                  border: "none",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: "0.875rem"
                }}
              >
                Mark All Absent
              </button>
              <button
                type="button"
                onClick={() => markAll("Work From Home")}
                style={{
                  background: "#10b981",
                  color: "white",
                  padding: "0.5rem 1rem",
                  border: "none",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: "0.875rem"
                }}
              >
                Mark All WFH
              </button>
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <div style={{ fontWeight: 600, marginBottom: "0.5rem" }}>
                Faculty ({faculty.length})
              </div>
              <div style={{ maxHeight: "400px", overflowY: "auto", border: "1px solid #e5e7eb", borderRadius: 6 }}>
                {attendance.map((att, index) => (
                  <div key={att.facultyId} style={{ 
                    padding: "1rem", 
                    borderBottom: index < attendance.length - 1 ? "1px solid #e5e7eb" : "none",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr 1fr",
                    gap: "1rem",
                    alignItems: "center"
                  }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{att.facultyName}</div>
                      <div style={{ color: "#6b7280", fontSize: "0.875rem" }}>{att.designation}</div>
                    </div>
                    
                    <div>
                      <select
                        value={att.status}
                        onChange={e => handleAttendanceChange(att.facultyId, "status", e.target.value)}
                        style={{
                          width: "100%",
                          padding: "0.5rem",
                          border: "1px solid #d1d5db",
                          borderRadius: 4,
                          fontSize: "0.875rem"
                        }}
                      >
                        {statusOptions.map(option => (
                          <option key={option.value} value={option.value} style={{ color: option.color }}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <input
                        type="text"
                        value={att.remarks}
                        onChange={e => handleAttendanceChange(att.facultyId, "remarks", e.target.value)}
                        placeholder="Remarks (optional)"
                        style={{
                          width: "100%",
                          padding: "0.5rem",
                          border: "1px solid #d1d5db",
                          borderRadius: 4,
                          fontSize: "0.875rem"
                        }}
                      />
                    </div>
                    
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <input
                        type="time"
                        value={att.checkInTime}
                        onChange={e => handleAttendanceChange(att.facultyId, "checkInTime", e.target.value)}
                        placeholder="Check In"
                        style={{
                          padding: "0.5rem",
                          border: "1px solid #d1d5db",
                          borderRadius: 4,
                          fontSize: "0.875rem"
                        }}
                      />
                      <input
                        type="time"
                        value={att.checkOutTime}
                        onChange={e => handleAttendanceChange(att.facultyId, "checkOutTime", e.target.value)}
                        placeholder="Check Out"
                        style={{
                          padding: "0.5rem",
                          border: "1px solid #d1d5db",
                          borderRadius: 4,
                          fontSize: "0.875rem"
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: loading ? "#9ca3af" : "#22c55e",
                  color: "white",
                  padding: "0.75rem 1.5rem",
                  border: "none",
                  borderRadius: 6,
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: 600,
                  flex: 1
                }}
              >
                {loading ? "Marking Attendance..." : "Mark Attendance"}
              </button>
              
              {showCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  style={{
                    background: "#6b7280",
                    color: "white",
                    padding: "0.75rem 1.5rem",
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontWeight: 600
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </>
        )}
      </form>
    </div>
  );
}

export default FacultyAttendanceForm;