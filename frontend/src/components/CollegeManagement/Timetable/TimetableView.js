import React, { useState, useEffect } from "react";
import { getTimetable } from "../../../apis/collegeApi";
import { FaCalendarAlt, FaUser, FaDoorOpen, FaClock, FaFilter, FaDownload, FaPrint, FaEye } from "react-icons/fa";

function TimetableView() {
  const [timetable, setTimetable] = useState({});
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    department: "",
    course: "",
    academicYear: "",
    semester: "",
    section: "",
    faculty: "",
    room: "",
    academicSession: "",
    term: ""
  });
  const [viewMode, setViewMode] = useState("weekly"); // weekly, daily, faculty, room
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [timeSlots, setTimeSlots] = useState([]);

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const defaultTimeSlots = [
    "08:00-09:00", "09:00-10:00", "10:00-11:00", "11:00-12:00",
    "12:00-13:00", "13:00-14:00", "14:00-15:00", "15:00-16:00",
    "16:00-17:00", "17:00-18:00"
  ];

  useEffect(() => {
    loadTimetable();
  }, [filters]);

  useEffect(() => {
    setTimeSlots(defaultTimeSlots);
  }, []);

  const loadTimetable = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== "")
      );
      const response = await getTimetable(params);
      setTimetable(response.data);
    } catch (error) {
      console.error("Error loading timetable:", error);
      setTimetable({});
    } finally {
      setLoading(false);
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
      course: "",
      academicYear: "",
      semester: "",
      section: "",
      faculty: "",
      room: "",
      academicSession: "",
      term: ""
    });
  };

  const getScheduleForTimeSlot = (day, timeSlot) => {
    const daySchedules = timetable[day.toLowerCase()] || [];
    return daySchedules.find(schedule => 
      schedule.startTime === timeSlot.split('-')[0] && 
      schedule.endTime === timeSlot.split('-')[1]
    );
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
    // Implementation for exporting timetable
    console.log("Export functionality to be implemented");
  };

  const printTimetable = () => {
    window.print();
  };

  const renderWeeklyView = () => (
    <div style={{ overflowX: "auto" }}>
      <table style={{ 
        width: "100%", 
        borderCollapse: "collapse", 
        background: "#fff",
        borderRadius: 8,
        overflow: "hidden",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)"
      }}>
        <thead>
          <tr style={{ background: "#f3f4f6" }}>
            <th style={{ 
              padding: "1rem", 
              border: "1px solid #e5e7eb", 
              fontWeight: 600,
              minWidth: "120px"
            }}>
              Time
            </th>
            {days.map(day => (
              <th key={day} style={{ 
                padding: "1rem", 
                border: "1px solid #e5e7eb", 
                fontWeight: 600,
                minWidth: "200px",
                textAlign: "center"
              }}>
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {timeSlots.map(timeSlot => (
            <tr key={timeSlot}>
              <td style={{ 
                padding: "0.75rem", 
                border: "1px solid #e5e7eb", 
                background: "#f9fafb",
                fontWeight: 500,
                textAlign: "center"
              }}>
                {timeSlot}
              </td>
              {days.map(day => {
                const schedule = getScheduleForTimeSlot(day, timeSlot);
                return (
                  <td key={day} style={{ 
                    padding: "0.5rem", 
                    border: "1px solid #e5e7eb",
                    minHeight: "80px",
                    verticalAlign: "top"
                  }}>
                    {schedule ? (
                      <div style={{
                        background: getClassTypeColor(schedule.classType),
                        color: "#fff",
                        padding: "0.5rem",
                        borderRadius: 6,
                        fontSize: "0.875rem",
                        cursor: "pointer",
                        transition: "transform 0.2s"
                      }}
                      onMouseEnter={(e) => e.target.style.transform = "scale(1.02)"}
                      onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                      >
                        <div style={{ fontWeight: 600, marginBottom: "0.25rem" }}>
                          {schedule.subject}
                        </div>
                        <div style={{ fontSize: "0.75rem", opacity: 0.9 }}>
                          {schedule.faculty?.name}
                        </div>
                        <div style={{ fontSize: "0.75rem", opacity: 0.9 }}>
                          {schedule.room?.roomName}
                        </div>
                        <div style={{ 
                          fontSize: "0.75rem", 
                          opacity: 0.9,
                          marginTop: "0.25rem",
                          padding: "0.1rem 0.3rem",
                          background: "rgba(255,255,255,0.2)",
                          borderRadius: 3,
                          display: "inline-block"
                        }}>
                          {schedule.classType}
                        </div>
                      </div>
                    ) : (
                      <div style={{ 
                        height: "60px", 
                        background: "#f9fafb", 
                        borderRadius: 4,
                        border: "1px dashed #d1d5db"
                      }}></div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderDailyView = () => {
    const daySchedules = timetable[selectedDay.toLowerCase()] || [];
    
    return (
      <div>
        <div style={{ 
          display: "flex", 
          gap: "1rem", 
          marginBottom: "1rem",
          flexWrap: "wrap"
        }}>
          {days.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              style={{
                padding: "0.5rem 1rem",
                background: selectedDay === day ? "#3b82f6" : "#f3f4f6",
                color: selectedDay === day ? "#fff" : "#374151",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
                fontWeight: 500
              }}
            >
              {day}
            </button>
          ))}
        </div>

        <div style={{ 
          background: "#fff", 
          borderRadius: 8, 
          padding: "1rem",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)"
        }}>
          <h3 style={{ margin: "0 0 1rem 0", color: "#374151" }}>
            {selectedDay} Schedule
          </h3>
          
          {daySchedules.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "#6b7280" }}>
              No schedules for {selectedDay}
            </div>
          ) : (
            <div style={{ display: "grid", gap: "1rem" }}>
              {daySchedules
                .sort((a, b) => a.startTime.localeCompare(b.startTime))
                .map((schedule, index) => (
                  <div key={index} style={{
                    display: "grid",
                    gridTemplateColumns: "120px 1fr 150px 120px",
                    gap: "1rem",
                    padding: "1rem",
                    background: "#f9fafb",
                    borderRadius: 6,
                    border: "1px solid #e5e7eb",
                    alignItems: "center"
                  }}>
                    <div style={{ fontWeight: 600, color: "#374151" }}>
                      {schedule.startTime} - {schedule.endTime}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: "#374151" }}>
                        {schedule.subject} ({schedule.subjectCode})
                      </div>
                      <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                        {schedule.course} {schedule.academicYear} {schedule.semester} {schedule.section}
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <FaUser color="#6b7280" />
                      <span>{schedule.faculty?.name}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <FaDoorOpen color="#6b7280" />
                      <span>{schedule.room?.roomName}</span>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div style={{ width: "100%" }}>
      {/* Header */}
      <div style={{ 
        background: "#fff", 
        padding: "1.5rem", 
        borderRadius: 8, 
        marginBottom: "1rem",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        border: "1px solid #e5e7eb"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <div>
            <h2 style={{ margin: 0, color: "#374151" }}>Timetable View</h2>
            <p style={{ margin: "0.5rem 0 0 0", color: "#6b7280" }}>
              Comprehensive timetable management and viewing
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              onClick={exportTimetable}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.5rem 1rem",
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
            <button
              onClick={printTimetable}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.5rem 1rem",
                background: "#3b82f6",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer"
              }}
            >
              <FaPrint />
              Print
            </button>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
          <button
            onClick={() => setViewMode("weekly")}
            style={{
              padding: "0.5rem 1rem",
              background: viewMode === "weekly" ? "#3b82f6" : "#f3f4f6",
              color: viewMode === "weekly" ? "#fff" : "#374151",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: 500
            }}
          >
            Weekly View
          </button>
          <button
            onClick={() => setViewMode("daily")}
            style={{
              padding: "0.5rem 1rem",
              background: viewMode === "daily" ? "#3b82f6" : "#f3f4f6",
              color: viewMode === "daily" ? "#fff" : "#374151",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: 500
            }}
          >
            Daily View
          </button>
        </div>

        {/* Filters */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
          gap: "1rem",
          padding: "1rem",
          background: "#f9fafb",
          borderRadius: 6,
          border: "1px solid #e5e7eb"
        }}>
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontWeight: 500 }}>Department</label>
            <input
              type="text"
              placeholder="Filter by department"
              value={filters.department}
              onChange={e => handleFilterChange('department', e.target.value)}
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: 4,
                border: "1px solid #d1d5db"
              }}
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontWeight: 500 }}>Course</label>
            <input
              type="text"
              placeholder="Filter by course"
              value={filters.course}
              onChange={e => handleFilterChange('course', e.target.value)}
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: 4,
                border: "1px solid #d1d5db"
              }}
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontWeight: 500 }}>Academic Year</label>
            <input
              type="text"
              placeholder="Filter by year"
              value={filters.academicYear}
              onChange={e => handleFilterChange('academicYear', e.target.value)}
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: 4,
                border: "1px solid #d1d5db"
              }}
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontWeight: 500 }}>Section</label>
            <input
              type="text"
              placeholder="Filter by section"
              value={filters.section}
              onChange={e => handleFilterChange('section', e.target.value)}
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: 4,
                border: "1px solid #d1d5db"
              }}
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontWeight: 500 }}>Faculty</label>
            <input
              type="text"
              placeholder="Filter by faculty"
              value={filters.faculty}
              onChange={e => handleFilterChange('faculty', e.target.value)}
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: 4,
                border: "1px solid #d1d5db"
              }}
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem", fontWeight: 500 }}>Room</label>
            <input
              type="text"
              placeholder="Filter by room"
              value={filters.room}
              onChange={e => handleFilterChange('room', e.target.value)}
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: 4,
                border: "1px solid #d1d5db"
              }}
            />
          </div>
          <div style={{ display: "flex", alignItems: "end" }}>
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
        </div>
      </div>

      {/* Timetable Content */}
      <div style={{ 
        background: "#fff", 
        borderRadius: 8, 
        padding: "1rem",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        border: "1px solid #e5e7eb"
      }}>
        {loading ? (
          <div style={{ textAlign: "center", padding: "2rem" }}>
            Loading timetable...
          </div>
        ) : (
          <>
            {viewMode === "weekly" ? renderWeeklyView() : renderDailyView()}
          </>
        )}
      </div>

      {/* Legend */}
      <div style={{ 
        background: "#fff", 
        padding: "1rem", 
        borderRadius: 8, 
        marginTop: "1rem",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        border: "1px solid #e5e7eb"
      }}>
        <h4 style={{ margin: "0 0 1rem 0", color: "#374151" }}>Legend</h4>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          {[
            { type: 'Lecture', color: '#3b82f6' },
            { type: 'Lab', color: '#10b981' },
            { type: 'Tutorial', color: '#f59e0b' },
            { type: 'Practical', color: '#8b5cf6' },
            { type: 'Exam', color: '#ef4444' }
          ].map(item => (
            <div key={item.type} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <div style={{
                width: "16px",
                height: "16px",
                background: item.color,
                borderRadius: 4
              }}></div>
              <span style={{ fontSize: "0.875rem" }}>{item.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TimetableView; 