import React, { useState, useEffect } from "react";
import { 
  fetchDepartments, 
  getStudentAttendanceStats, 
  getFacultyAttendanceStats,
  getStudentAttendanceAnalytics,
  getFacultyAttendanceAnalytics
} from "../../../apis/collegeApi";

function exportToCSV(rows, filename) {
  const processRow = row => row.map(String).map(v => '"' + v.replace(/"/g, '""') + '"').join(',');
  const csv = [Object.keys(rows[0]).join(",")].concat(rows.map(row => processRow(Object.values(row)))).join("\n");
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.URL.revokeObjectURL(url);
}

function AttendanceReportSection() {
  const [filters, setFilters] = useState({
    department: "",
    course: "",
    year: "",
    section: "",
    fromDate: "",
    toDate: "",
    reportType: "student", // student or faculty
    semester: "",
    academicYear: ""
  });
  const [departments, setDepartments] = useState([]);
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch departments on mount
  useEffect(() => {
    fetchDepartments().then(res => {
      setDepartments(res.data || []);
    }).catch(() => setDepartments([]));
  }, []);

  // Fetch attendance statistics
  const fetchStats = async () => {
    if (!filters.department) {
      setError("Please select a department");
      return;
    }

    setLoading(true);
    setError("");
    
    try {
      const params = {
        department: filters.department,
        course: filters.course,
        year: filters.year,
        section: filters.section,
        fromDate: filters.fromDate,
        toDate: filters.toDate,
        semester: filters.semester,
        academicYear: filters.academicYear
      };

      const [statsResponse, analyticsResponse] = await Promise.all([
        filters.reportType === "student" 
          ? getStudentAttendanceStats(params)
          : getFacultyAttendanceStats(params),
        filters.reportType === "student"
          ? getStudentAttendanceAnalytics(params)
          : getFacultyAttendanceAnalytics(params)
      ]);
      
      setStats(statsResponse.data);
      setAnalytics(analyticsResponse.data);
    } catch (err) {
      setError("Failed to fetch attendance statistics. Please try again.");
      setStats(null);
      setAnalytics(null);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleExport = () => {
    if (!stats) return;

    const exportData = filters.reportType === "student" 
      ? stats.studentStats.map(stat => ({
          Student: stat._id.student || "N/A",
          Department: stat._id.department || "N/A",
          Course: stat._id.course || "N/A",
          Year: stat._id.year || "N/A",
          Section: stat._id.section || "N/A",
          Subject: stat._id.subject || "N/A",
          "Total Sessions": stat.totalSessions,
          "Present Sessions": stat.presentSessions,
          "Absent Sessions": stat.absentSessions,
          "Late Sessions": stat.lateSessions,
          "Leave Sessions": stat.leaveSessions,
          "OD Sessions": stat.odSessions,
          "Attendance Percentage": `${stat.attendancePercentage.toFixed(1)}%`
        }))
      : stats.facultyStats.map(stat => ({
          Faculty: stat._id.faculty || "N/A",
          Department: stat._id.department || "N/A",
          "Total Days": stat.totalDays,
          "Present Days": stat.presentDays,
          "Absent Days": stat.absentDays,
          "Late Days": stat.lateDays,
          "Leave Days": stat.leaveDays,
          "Work From Home Days": stat.workFromHomeDays,
          "Working Hours": stat.totalWorkingHours,
          "Overtime Hours": stat.totalOvertimeHours,
          "Attendance Percentage": `${stat.attendancePercentage.toFixed(1)}%`
        }));

    const filename = `${filters.reportType}_attendance_report_${new Date().toISOString().split('T')[0]}.csv`;
    exportToCSV(exportData, filename);
  };

  const defaulters = stats ? (filters.reportType === "student" ? stats.defaulters : stats.defaulters) : [];
  const overallStats = stats ? stats.overallStats : null;

  return (
    <div style={{ background: "#fff", borderRadius: 10, padding: "1.5rem", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", marginBottom: "2rem" }}>
      <div style={{ fontWeight: 700, fontSize: "1.2rem", marginBottom: "1rem" }}>Attendance Analytics & Reports</div>
      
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

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: 16 }}>
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Report Type</label>
          <select 
            value={filters.reportType} 
            onChange={e => handleFilterChange("reportType", e.target.value)}
            style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
          >
            <option value="student">Student Attendance</option>
            <option value="faculty">Faculty Attendance</option>
          </select>
        </div>
        
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Department *</label>
          <select 
            value={filters.department} 
            onChange={e => handleFilterChange("department", e.target.value)}
            style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
          >
            <option value="">Select Department</option>
            {departments.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
          </select>
        </div>
        
        {filters.reportType === "student" && (
          <>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Course</label>
              <select 
                value={filters.course} 
                onChange={e => handleFilterChange("course", e.target.value)}
                style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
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
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Year</label>
              <select 
                value={filters.year} 
                onChange={e => handleFilterChange("year", e.target.value)}
                style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
              >
                <option value="">All Years</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>
            
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Section</label>
              <select 
                value={filters.section} 
                onChange={e => handleFilterChange("section", e.target.value)}
                style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
              >
                <option value="">All Sections</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </div>
          </>
        )}
        
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Semester</label>
          <select 
            value={filters.semester} 
            onChange={e => handleFilterChange("semester", e.target.value)}
            style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
          >
            <option value="">All Semesters</option>
            <option value="Odd Semester">Odd Semester</option>
            <option value="Even Semester">Even Semester</option>
          </select>
        </div>
        
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "#374151" }}>Academic Year</label>
          <select 
            value={filters.academicYear} 
            onChange={e => handleFilterChange("academicYear", e.target.value)}
            style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: 6 }}
          >
            <option value="">All Years</option>
            <option value="2023-2024">2023-2024</option>
            <option value="2024-2025">2024-2025</option>
            <option value="2025-2026">2025-2026</option>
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
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <button
          onClick={fetchStats}
          disabled={loading || !filters.department}
          style={{
            background: filters.department && !loading ? "#2563eb" : "#9ca3af",
            color: "white",
            padding: "0.75rem 1.5rem",
            border: "none",
            borderRadius: 6,
            cursor: filters.department && !loading ? "pointer" : "not-allowed",
            fontWeight: 600,
            marginRight: "1rem"
          }}
        >
          {loading ? "Loading..." : "Generate Report"}
        </button>
        
        {stats && (
          <button
            onClick={handleExport}
            style={{
              background: "#22c55e",
              color: "white",
              padding: "0.75rem 1.5rem",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: 600
            }}
          >
            Export to CSV
          </button>
        )}
      </div>

      {stats && (
        <>
          {/* Overall Statistics */}
          <div style={{ 
            background: "#f8fafc", 
            padding: "1.5rem", 
            borderRadius: 8, 
            marginBottom: "2rem",
            border: "1px solid #e2e8f0"
          }}>
            <div style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "1rem" }}>Overall Statistics</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2rem", fontWeight: 700, color: "#2563eb" }}>
                  {overallStats?.totalStudents || overallStats?.totalFaculty || 0}
                </div>
                <div style={{ color: "#6b7280", fontSize: "0.875rem" }}>
                  Total {filters.reportType === "student" ? "Students" : "Faculty"}
                </div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2rem", fontWeight: 700, color: "#22c55e" }}>
                  {overallStats?.avgAttendance?.toFixed(1) || 0}%
                </div>
                <div style={{ color: "#6b7280", fontSize: "0.875rem" }}>Average Attendance</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2rem", fontWeight: 700, color: "#ef4444" }}>
                  {overallStats?.totalDefaulters || 0}
                </div>
                <div style={{ color: "#6b7280", fontSize: "0.875rem" }}>Defaulters</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2rem", fontWeight: 700, color: "#f59e0b" }}>
                  {overallStats?.defaulterPercentage?.toFixed(1) || 0}%
                </div>
                <div style={{ color: "#6b7280", fontSize: "0.875rem" }}>Defaulter Rate</div>
              </div>
            </div>
          </div>

          {/* Defaulters List */}
          {defaulters.length > 0 && (
            <div style={{ marginBottom: "2rem" }}>
              <div style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "1rem" }}>
                Defaulters ({defaulters.length})
              </div>
              <div style={{ 
                maxHeight: "300px", 
                overflowY: "auto", 
                border: "1px solid #e5e7eb", 
                borderRadius: 6 
              }}>
                {defaulters.map((defaulter, index) => (
                  <div key={index} style={{ 
                    padding: "1rem", 
                    borderBottom: index < defaulters.length - 1 ? "1px solid #e5e7eb" : "none",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>
                        {filters.reportType === "student" 
                          ? `${defaulter._id.student || "N/A"} (${defaulter._id.course || "N/A"} ${defaulter._id.year || "N/A"} - ${defaulter._id.section || "N/A"})`
                          : defaulter._id.faculty || "N/A"
                        }
                      </div>
                      <div style={{ color: "#6b7280", fontSize: "0.875rem" }}>
                        {filters.reportType === "student" 
                          ? `Subject: ${defaulter._id.subject || "N/A"}`
                          : `Department: ${defaulter._id.department || "N/A"}`
                        }
                      </div>
                    </div>
                    <div style={{ 
                      background: "#fef2f2", 
                      color: "#dc2626", 
                      padding: "0.25rem 0.75rem", 
                      borderRadius: 4,
                      fontWeight: 600,
                      fontSize: "0.875rem"
                    }}>
                      {defaulter.attendancePercentage.toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subject/Department Statistics */}
          {stats.subjectStats && stats.subjectStats.length > 0 && (
            <div style={{ marginBottom: "2rem" }}>
              <div style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "1rem" }}>
                Subject-wise Statistics
              </div>
              <div style={{ 
                maxHeight: "300px", 
                overflowY: "auto", 
                border: "1px solid #e5e7eb", 
                borderRadius: 6 
              }}>
                {stats.subjectStats.map((subject, index) => (
                  <div key={index} style={{ 
                    padding: "1rem", 
                    borderBottom: index < stats.subjectStats.length - 1 ? "1px solid #e5e7eb" : "none",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}>
                    <div style={{ fontWeight: 600 }}>{subject._id}</div>
                    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "1.25rem", fontWeight: 700, color: "#2563eb" }}>
                          {subject.totalSessions}
                        </div>
                        <div style={{ color: "#6b7280", fontSize: "0.75rem" }}>Total</div>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "1.25rem", fontWeight: 700, color: "#22c55e" }}>
                          {subject.presentSessions}
                        </div>
                        <div style={{ color: "#6b7280", fontSize: "0.75rem" }}>Present</div>
                      </div>
                      <div style={{ 
                        background: "#f0fdf4", 
                        color: "#16a34a", 
                        padding: "0.25rem 0.75rem", 
                        borderRadius: 4,
                        fontWeight: 600,
                        fontSize: "0.875rem"
                      }}>
                        {subject.avgAttendance.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Analytics Charts */}
          {analytics && (
            <div style={{ marginBottom: "2rem" }}>
              <div style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "1rem" }}>
                Attendance Trends
              </div>
              <div style={{ 
                background: "#f8fafc", 
                padding: "1.5rem", 
                borderRadius: 8,
                border: "1px solid #e2e8f0"
              }}>
                <div style={{ color: "#6b7280", textAlign: "center", padding: "2rem" }}>
                  Chart visualization would be implemented here using a charting library like Chart.js or Recharts
                </div>
                <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                  Daily trends, status distribution, and performance analytics would be displayed as interactive charts.
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default AttendanceReportSection;