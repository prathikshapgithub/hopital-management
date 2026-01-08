import React, { useState, useEffect } from "react";
import { 
  fetchDepartments, 
  getStudentsByClass, 
  markBulkStudentAttendance,
  fetchUniqueCourses,
  fetchUniqueYears,
  fetchUniqueSections,
  fetchUniqueSubjects
} from "../../../apis/collegeApi";
import { jwtDecode } from "jwt-decode";

// Dummy data for UI prototyping
const departments = [
  { _id: "d1", name: "Computer Science" },
  { _id: "d2", name: "Electronics" }
];
const courses = ["B.Tech", "M.Tech"];
const years = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
const sections = ["A", "B", "C"];
const subjects = ["Mathematics", "Physics", "Programming", "Electronics"];
const dummyStudents = [
  { _id: "s1", name: "Alice" },
  { _id: "s2", name: "Bob" },
  { _id: "s3", name: "Charlie" },
  { _id: "s4", name: "David" }
];

const attendanceTypes = ["Lecture", "Lab", "Tutorial", "Exam", "Event", "Practical", "Seminar", "Workshop"];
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
const periods = ["1st Period", "2nd Period", "3rd Period", "4th Period", "5th Period", "6th Period", "7th Period", "8th Period"];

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

function StudentAttendanceForm({ onSuccess }) {
  const [form, setForm] = useState({
    department: "",
    course: "",
    year: "",
    section: "",
    subject: "",
    date: new Date().toISOString().split('T')[0],
    type: "Lecture",
    period: "1st Period",
    roomNumber: "",
    facultyInCharge: ""
  });
  const [departments, setDepartments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [years, setYears] = useState([]);
  const [sections, setSections] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch departments on mount
  useEffect(() => {
    fetchDepartments().then(res => {
      setDepartments(res.data || []);
    }).catch(() => setDepartments([]));
  }, []);

  // Fetch courses when department changes
  useEffect(() => {
    if (form.department) {
      fetchUniqueCourses({ department: form.department }).then(res => {
        setCourses(res.data || []);
      }).catch(() => setCourses([]));
    } else {
      setCourses([]);
    }
    setForm(prev => ({ ...prev, course: "", year: "", section: "", subject: "" }));
    setYears([]); setSections([]); setSubjects([]);
  }, [form.department]);

  // Fetch years when course changes
  useEffect(() => {
    if (form.department && form.course) {
      fetchUniqueYears({ department: form.department, course: form.course }).then(res => {
        setYears(res.data || []);
      }).catch(() => setYears([]));
    } else {
      setYears([]);
    }
    setForm(prev => ({ ...prev, year: "", section: "", subject: "" }));
    setSections([]); setSubjects([]);
  }, [form.course]);

  // Fetch sections when year changes
  useEffect(() => {
    if (form.department && form.course && form.year) {
      fetchUniqueSections({ department: form.department, course: form.course, academicYear: form.year }).then(res => {
        setSections(res.data || []);
      }).catch(() => setSections([]));
    } else {
      setSections([]);
    }
    setForm(prev => ({ ...prev, section: "", subject: "" }));
    setSubjects([]);
  }, [form.year]);

  // Fetch subjects when section changes
  useEffect(() => {
    if (form.department && form.course && form.year && form.section) {
      fetchUniqueSubjects({ department: form.department, course: form.course, academicYear: form.year, section: form.section }).then(res => {
        setSubjects(res.data || []);
      }).catch(() => setSubjects([]));
    } else {
      setSubjects([]);
    }
    setForm(prev => ({ ...prev, subject: "" }));
  }, [form.section]);

  // Fetch students for the selected class
  const fetchStudents = async () => {
    if (!form.department || !form.course || !form.year || !form.section || !form.subject || !form.date) {
      setError("Please fill all required fields before fetching students");
      return;
    }

    setFetching(true);
    setError("");
    try {
      const response = await getStudentsByClass({
        department: form.department,
        course: form.course,
        year: form.year,
        section: form.section,
        subject: form.subject,
        date: form.date
      });
      
      const studentList = response.data || [];
      setStudents(studentList);
      setAttendance(studentList.map(s => ({ 
        studentId: s._id, 
        status: s.existingAttendance ? s.existingAttendance.status : "Present", 
        remarks: s.existingAttendance ? s.existingAttendance.remarks : "",
        studentName: s.name,
        rollNumber: s.rollNumber,
        isLate: false,
        lateMinutes: 0,
        sessionStartTime: "",
        sessionEndTime: "",
        leaveType: "",
        leaveReason: ""
      })));
    } catch (err) {
      setError("Failed to fetch students. Please check your selection.");
      setStudents([]);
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

  const handleAttendanceChange = (studentId, field, value) => {
    setAttendance(prev =>
      prev.map(a =>
        a.studentId === studentId ? { ...a, [field]: value } : a
      )
    );
  };

  const markAll = (status) => {
    setAttendance(prev => prev.map(a => ({ ...a, status })));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    
    if (students.length === 0) {
      setError("Please fetch students first");
      return;
    }

    if (!form.department || !form.course || !form.year || !form.section || !form.subject || !form.date) {
      setError("Please fill all required fields");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const attendanceData = {
        department: form.department,
        course: form.course,
        year: form.year,
        section: form.section,
        subject: form.subject,
        date: form.date,
        type: form.type,
        period: form.period,
        roomNumber: form.roomNumber,
        facultyInCharge: form.facultyInCharge,
        attendance: attendance,
        markedBy: getCurrentUserId() // Use actual user ID
      };

      await markBulkStudentAttendance(attendanceData);
      
      setSuccess("Attendance marked successfully!");
      setStudents([]);
      setAttendance([]);
      setForm({
        department: "",
        course: "",
        year: "",
        section: "",
        subject: "",
        date: new Date().toISOString().split('T')[0],
        type: "Lecture",
        period: "1st Period",
        roomNumber: "",
        facultyInCharge: ""
      });
      
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to mark attendance. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Enable fetch students button only if all class fields are selected
  const canFetchStudents = form.department && form.course && form.year && form.section && form.subject && form.date;

  return (
    <div style={{ background: "#fff", borderRadius: 10, padding: "1.5rem", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", marginBottom: "2rem" }}>
      <div style={{ fontWeight: 700, fontSize: "1.2rem", marginBottom: "1rem" }}>Mark Student Attendance</div>
      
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
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Course *</label>
            <select 
              value={form.course} 
              onChange={e => handleFormChange("course", e.target.value)} 
              required
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
            >
              <option value="">Select Course</option>
              {courses.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Year *</label>
            <select 
              value={form.year} 
              onChange={e => handleFormChange("year", e.target.value)} 
              required
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
            >
              <option value="">Select Year</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Section *</label>
            <select 
              value={form.section} 
              onChange={e => handleFormChange("section", e.target.value)} 
              required
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
            >
              <option value="">Select Section</option>
              {sections.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Subject *</label>
            <input 
              type="text" 
              value={form.subject} 
              onChange={e => handleFormChange("subject", e.target.value)} 
              required
              placeholder="Enter subject name"
              style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
            />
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
            onClick={fetchStudents}
            disabled={!canFetchStudents || fetching}
            style={{
              background: canFetchStudents ? "#2563eb" : "#9ca3af",
              color: "white",
              padding: "0.75rem 1.5rem",
              border: "none",
              borderRadius: 6,
              cursor: canFetchStudents ? "pointer" : "not-allowed",
              fontWeight: 600
            }}
          >
            {fetching ? "Fetching..." : "Fetch Students"}
          </button>
        </div>

        {students.length > 0 && (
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
                onClick={() => markAll("Late")}
                style={{
                  background: "#f59e0b",
                  color: "white",
                  padding: "0.5rem 1rem",
                  border: "none",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: "0.875rem"
                }}
              >
                Mark All Late
              </button>
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <div style={{ fontWeight: 600, marginBottom: "0.5rem" }}>
                Students ({students.length})
              </div>
              <div style={{ maxHeight: "400px", overflowY: "auto", border: "1px solid #e5e7eb", borderRadius: 6 }}>
                {attendance.map((att, index) => (
                  <div key={att.studentId} style={{ 
                    padding: "1rem", 
                    borderBottom: index < attendance.length - 1 ? "1px solid #e5e7eb" : "none",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr 1fr",
                    gap: "1rem",
                    alignItems: "center"
                  }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{att.studentName}</div>
                      <div style={{ color: "#6b7280", fontSize: "0.875rem" }}>Roll: {att.rollNumber}</div>
                    </div>
                    
                    <div>
                      <select
                        value={att.status}
                        onChange={e => handleAttendanceChange(att.studentId, "status", e.target.value)}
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
                        onChange={e => handleAttendanceChange(att.studentId, "remarks", e.target.value)}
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
                        value={att.sessionStartTime}
                        onChange={e => handleAttendanceChange(att.studentId, "sessionStartTime", e.target.value)}
                        placeholder="Start Time"
                        style={{
                          padding: "0.5rem",
                          border: "1px solid #d1d5db",
                          borderRadius: 4,
                          fontSize: "0.875rem"
                        }}
                      />
                      <input
                        type="time"
                        value={att.sessionEndTime}
                        onChange={e => handleAttendanceChange(att.studentId, "sessionEndTime", e.target.value)}
                        placeholder="End Time"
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

            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? "#9ca3af" : "#2563eb",
                color: "white",
                padding: "0.75rem 1.5rem",
                border: "none",
                borderRadius: 6,
                cursor: loading ? "not-allowed" : "pointer",
                fontWeight: 600,
                width: "100%"
              }}
            >
              {loading ? "Marking Attendance..." : "Mark Attendance"}
            </button>
          </>
        )}
      </form>
    </div>
  );
}

export default StudentAttendanceForm;