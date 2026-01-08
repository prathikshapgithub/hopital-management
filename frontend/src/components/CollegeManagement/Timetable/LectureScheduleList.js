import React, { useEffect, useState } from "react";
import { 
  fetchLectureSchedules, 
  deleteLectureSchedule, 
  getTimetableStats,
  getScheduleConflicts 
} from "../../../apis/collegeApi";
import { FaEdit, FaTrash, FaCalendarAlt, FaUser, FaDoorOpen, FaClock, FaExclamationTriangle, FaFilter, FaSearch, FaDownload, FaEye } from "react-icons/fa";

function LectureScheduleList({ refresh, onEdit }) {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [stats, setStats] = useState({});
  const [conflicts, setConflicts] = useState([]);
  const [filters, setFilters] = useState({
    department: "",
    faculty: "",
    room: "",
    day: "",
    academicSession: "",
    term: "",
    course: "",
    academicYear: "",
    semester: "",
    section: "",
    status: "",
    classType: ""
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const loadSchedules = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== "")
      );
      const response = await fetchLectureSchedules(params);
      let filteredSchedules = response.data;

      // Apply search filter
      if (searchTerm) {
        filteredSchedules = filteredSchedules.filter(schedule =>
          schedule.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          schedule.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          schedule.subjectCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          schedule.faculty?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          schedule.room?.roomName?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      setSchedules(filteredSchedules);
    } catch (error) {
      console.error("Error loading schedules:", error);
      setSchedules([]);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const response = await getTimetableStats();
      setStats(response.data);
    } catch (error) {
      console.error("Error loading stats:", error);
    }
  };

  const loadConflicts = async () => {
    try {
      const response = await getScheduleConflicts();
      setConflicts(response.data);
    } catch (error) {
      console.error("Error loading conflicts:", error);
    }
  };

  useEffect(() => {
    loadSchedules();
    loadStats();
    loadConflicts();
  }, [refresh, filters, searchTerm]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteLectureSchedule(id);
      loadSchedules();
      loadStats();
    } catch (error) {
      console.error("Error deleting schedule:", error);
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      department: "",
      faculty: "",
      room: "",
      day: "",
      academicSession: "",
      term: "",
      course: "",
      academicYear: "",
      semester: "",
      section: "",
      status: "",
      classType: ""
    });
    setSearchTerm("");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Scheduled': return '#10b981';
      case 'In Progress': return '#3b82f6';
      case 'Completed': return '#6b7280';
      case 'Cancelled': return '#ef4444';
      case 'Postponed': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const getClassTypeColor = (classType) => {
    switch (classType) {
      case 'Lecture': return '#3b82f6';
      case 'Lab': return '#10b981';
      case 'Tutorial': return '#f59e0b';
      case 'Practical': return '#8b5cf6';
      case 'Exam': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const exportTimetable = () => {
    // Implementation for exporting timetable to CSV/PDF
    console.log("Export functionality to be implemented");
  };

  return (
    <div style={{ width: "100%" }}>
      {/* Statistics Cards */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
        gap: "1rem", 
        marginBottom: "2rem" 
      }}>
        <div style={{ 
          background: "#fff", 
          padding: "1rem", 
          borderRadius: 8, 
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <FaCalendarAlt color="#3b82f6" />
            <span style={{ fontWeight: 600, color: "#374151" }}>Total Schedules</span>
          </div>
          <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#3b82f6" }}>
            {stats.totalSchedules || 0}
          </div>
        </div>

        <div style={{ 
          background: "#fff", 
          padding: "1rem", 
          borderRadius: 8, 
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <FaClock color="#10b981" />
            <span style={{ fontWeight: 600, color: "#374151" }}>Total Hours</span>
          </div>
          <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#10b981" }}>
            {Math.round((stats.totalHours || 0) * 10) / 10}
          </div>
        </div>

        <div style={{ 
          background: "#fff", 
          padding: "1rem", 
          borderRadius: 8, 
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <FaExclamationTriangle color="#ef4444" />
            <span style={{ fontWeight: 600, color: "#374151" }}>Conflicts</span>
          </div>
          <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#ef4444" }}>
            {conflicts.length}
          </div>
        </div>

        <div style={{ 
          background: "#fff", 
          padding: "1rem", 
          borderRadius: 8, 
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <FaUser color="#8b5cf6" />
            <span style={{ fontWeight: 600, color: "#374151" }}>Active Faculty</span>
          </div>
          <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#8b5cf6" }}>
            {Object.keys(stats.byFaculty || {}).length}
          </div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div style={{ 
        background: "#fff", 
        padding: "1rem", 
        borderRadius: 8, 
        marginBottom: "1rem",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        border: "1px solid #e5e7eb"
      }}>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1rem" }}>
          <div style={{ flex: 1, position: "relative" }}>
            <FaSearch style={{ 
              position: "absolute", 
              left: "12px", 
              top: "50%", 
              transform: "translateY(-50%)", 
              color: "#9ca3af" 
            }} />
            <input
              type="text"
              placeholder="Search schedules..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem 1rem 0.7rem 2.5rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem"
              }}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.7rem 1rem",
              background: "#f3f4f6",
              border: "1px solid #d1d5db",
              borderRadius: 6,
              cursor: "pointer"
            }}
          >
            <FaFilter />
            Filters
          </button>
          <button
            onClick={exportTimetable}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.7rem 1rem",
              background: "#10b981",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer"
            }}
          >
            <FaDownload />
            Export
          </button>
        </div>

        {showFilters && (
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
            gap: "1rem",
            padding: "1rem",
            background: "#f9fafb",
            borderRadius: 6,
            border: "1px solid #e5e7eb"
          }}>
            <select
              value={filters.department}
              onChange={e => handleFilterChange('department', e.target.value)}
              style={{
                padding: "0.5rem",
                borderRadius: 4,
                border: "1px solid #d1d5db"
              }}
            >
              <option value="">All Departments</option>
              {/* Add department options */}
            </select>

            <select
              value={filters.day}
              onChange={e => handleFilterChange('day', e.target.value)}
              style={{
                padding: "0.5rem",
                borderRadius: 4,
                border: "1px solid #d1d5db"
              }}
            >
              <option value="">All Days</option>
              <option value="Monday">Monday</option>
              <option value="Tuesday">Tuesday</option>
              <option value="Wednesday">Wednesday</option>
              <option value="Thursday">Thursday</option>
              <option value="Friday">Friday</option>
              <option value="Saturday">Saturday</option>
              <option value="Sunday">Sunday</option>
            </select>

            <select
              value={filters.classType}
              onChange={e => handleFilterChange('classType', e.target.value)}
              style={{
                padding: "0.5rem",
                borderRadius: 4,
                border: "1px solid #d1d5db"
              }}
            >
              <option value="">All Types</option>
              <option value="Lecture">Lecture</option>
              <option value="Lab">Lab</option>
              <option value="Tutorial">Tutorial</option>
              <option value="Practical">Practical</option>
              <option value="Exam">Exam</option>
            </select>

            <select
              value={filters.status}
              onChange={e => handleFilterChange('status', e.target.value)}
              style={{
                padding: "0.5rem",
                borderRadius: 4,
                border: "1px solid #d1d5db"
              }}
            >
              <option value="">All Status</option>
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Postponed">Postponed</option>
            </select>

            <button
              onClick={clearFilters}
              style={{
                padding: "0.5rem 1rem",
                background: "#ef4444",
                color: "#fff",
                border: "none",
                borderRadius: 4,
                cursor: "pointer"
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Schedules Table */}
      <div style={{ 
        background: "#fff", 
        borderRadius: 8, 
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        border: "1px solid #e5e7eb",
        overflow: "hidden"
      }}>
        <div style={{ 
          padding: "1rem", 
          borderBottom: "1px solid #e5e7eb",
          background: "#f9fafb"
        }}>
          <div style={{ fontWeight: 700, fontSize: "1.1rem", color: "#374151" }}>
            Lecture Schedules ({schedules.length})
          </div>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f3f4f6" }}>
                <th style={{ padding: "0.75rem", textAlign: "left", fontWeight: 600 }}>Schedule</th>
                <th style={{ padding: "0.75rem", textAlign: "left", fontWeight: 600 }}>Class</th>
                <th style={{ padding: "0.75rem", textAlign: "left", fontWeight: 600 }}>Faculty</th>
                <th style={{ padding: "0.75rem", textAlign: "left", fontWeight: 600 }}>Room</th>
                <th style={{ padding: "0.75rem", textAlign: "left", fontWeight: 600 }}>Time</th>
                <th style={{ padding: "0.75rem", textAlign: "left", fontWeight: 600 }}>Status</th>
                <th style={{ padding: "0.75rem", textAlign: "center", fontWeight: 600 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center", padding: "2rem" }}>
                    Loading schedules...
                  </td>
                </tr>
              ) : schedules.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center", padding: "2rem" }}>
                    No schedules found matching your criteria.
                  </td>
                </tr>
              ) : (
                schedules.map((schedule) => (
                  <tr key={schedule._id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                    <td style={{ padding: "0.75rem" }}>
                      <div>
                        <div style={{ fontWeight: 600, color: "#374151" }}>
                          {schedule.title || schedule.subject}
                        </div>
                        <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                          {schedule.subjectCode}
                        </div>
                        <span style={{
                          background: getClassTypeColor(schedule.classType),
                          color: "#fff",
                          padding: "0.2rem 0.5rem",
                          borderRadius: 4,
                          fontSize: "0.75rem",
                          fontWeight: 500
                        }}>
                          {schedule.classType}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: "0.75rem" }}>
                      <div>
                        <div style={{ fontWeight: 500 }}>
                          {schedule.course} {schedule.academicYear}
                        </div>
                        <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                          {schedule.semester} - {schedule.section}
                        </div>
                        <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                          {schedule.department?.name}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "0.75rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <FaUser color="#6b7280" />
                        <div>
                          <div style={{ fontWeight: 500 }}>
                            {schedule.faculty?.name}
                          </div>
                          <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                            {schedule.faculty?.designation}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "0.75rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <FaDoorOpen color="#6b7280" />
                        <div>
                          <div style={{ fontWeight: 500 }}>
                            {schedule.room?.roomName}
                          </div>
                          <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                            {schedule.room?.roomNumber} ({schedule.room?.capacity} seats)
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "0.75rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <FaCalendarAlt color="#6b7280" />
                        <div>
                          <div style={{ fontWeight: 500 }}>
                            {schedule.day}
                          </div>
                          <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                            {schedule.startTime} - {schedule.endTime}
                          </div>
                          <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                            {schedule.duration} min
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "0.75rem" }}>
                      <span style={{
                        background: getStatusColor(schedule.status),
                        color: "#fff",
                        padding: "0.3rem 0.7rem",
                        borderRadius: 6,
                        fontSize: "0.875rem",
                        fontWeight: 500
                      }}>
                        {schedule.status}
                      </span>
                    </td>
                    <td style={{ padding: "0.75rem", textAlign: "center" }}>
                      <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center" }}>
                        <button
                          onClick={() => {
                            setSelectedSchedule(schedule);
                            setShowDetails(true);
                          }}
                          style={{
                            background: "#fff",
                            border: "1px solid #d1d5db",
                            borderRadius: 4,
                            padding: "0.3rem 0.5rem",
                            cursor: "pointer",
                            color: "#3b82f6"
                          }}
                          title="View Details"
                        >
                          <FaEye />
                        </button>
                        <button
                          onClick={() => onEdit && onEdit(schedule)}
                          style={{
                            background: "#fff",
                            border: "1px solid #d1d5db",
                            borderRadius: 4,
                            padding: "0.3rem 0.5rem",
                            cursor: "pointer",
                            color: "#f59e0b"
                          }}
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(schedule._id)}
                          disabled={deleteLoading === schedule._id}
                          style={{
                            background: "#fff",
                            border: "1px solid #d1d5db",
                            borderRadius: 4,
                            padding: "0.3rem 0.5rem",
                            cursor: "pointer",
                            color: "#ef4444"
                          }}
                          title="Delete"
                        >
                          {deleteLoading === schedule._id ? (
                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                          ) : (
                            <FaTrash />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Schedule Details Modal */}
      {showDetails && selectedSchedule && (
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
            borderRadius: 8,
            padding: "2rem",
            maxWidth: "600px",
            width: "90%",
            maxHeight: "80vh",
            overflow: "auto"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <h3 style={{ margin: 0 }}>Schedule Details</h3>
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
            
            <div style={{ display: "grid", gap: "1rem" }}>
              <div>
                <strong>Title:</strong> {selectedSchedule.title}
              </div>
              <div>
                <strong>Subject:</strong> {selectedSchedule.subject} ({selectedSchedule.subjectCode})
              </div>
              <div>
                <strong>Class:</strong> {selectedSchedule.course} {selectedSchedule.academicYear} {selectedSchedule.semester} {selectedSchedule.section}
              </div>
              <div>
                <strong>Department:</strong> {selectedSchedule.department?.name}
              </div>
              <div>
                <strong>Faculty:</strong> {selectedSchedule.faculty?.name} ({selectedSchedule.faculty?.designation})
              </div>
              <div>
                <strong>Room:</strong> {selectedSchedule.room?.roomName} ({selectedSchedule.room?.roomNumber})
              </div>
              <div>
                <strong>Schedule:</strong> {selectedSchedule.day} {selectedSchedule.startTime} - {selectedSchedule.endTime}
              </div>
              <div>
                <strong>Duration:</strong> {selectedSchedule.duration} minutes
              </div>
              <div>
                <strong>Type:</strong> {selectedSchedule.classType}
              </div>
              <div>
                <strong>Mode:</strong> {selectedSchedule.mode}
              </div>
              <div>
                <strong>Status:</strong> {selectedSchedule.status}
              </div>
              <div>
                <strong>Students:</strong> {selectedSchedule.totalStudents} / {selectedSchedule.maxStudents}
              </div>
              {selectedSchedule.description && (
                <div>
                  <strong>Description:</strong> {selectedSchedule.description}
                </div>
              )}
              {selectedSchedule.notes && (
                <div>
                  <strong>Notes:</strong> {selectedSchedule.notes}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LectureScheduleList;