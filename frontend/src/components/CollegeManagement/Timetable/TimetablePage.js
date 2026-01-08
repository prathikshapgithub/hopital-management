import React, { useState } from "react";
import LectureScheduleSection from "./LectureScheduleSection";
import RoomAllocationSection from "./RoomAllocationSection";
import FacultySubjectMappingSection from "./FacultySubjectMappingSection";
import ConflictDetectionSection from "./ConflictDetectionSection";
import TimetableView from "./TimetableView";
import { FaCalendarAlt, FaMapMarkerAlt, FaUser, FaExclamationTriangle, FaTable, FaPlus } from "react-icons/fa";

const sections = [
  {
    key: "view",
    title: "Timetable View",
    component: <TimetableView />
  },
  {
    key: "lecture",
    title: "Schedule Management",
    component: <LectureScheduleSection />
  },
  {
    key: "room",
    title: "Room Allocation",
    component: <RoomAllocationSection />
  },
  {
    key: "faculty",
    title: "Faculty Mapping",
    component: <FacultySubjectMappingSection />
  },
  {
    key: "conflict",
    title: "Conflict Detection",
    component: <ConflictDetectionSection />
  }
];

function TimetablePage() {
  const [activeSection, setActiveSection] = useState("view");

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "2rem 0" }}>
      <div style={{ 
        background: "#fff", 
        padding: "2rem", 
        borderRadius: 12, 
        marginBottom: "2rem",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        border: "1px solid #e5e7eb"
      }}>
        <h2 style={{ fontWeight: 700, fontSize: "2.5rem", marginBottom: "0.5rem", color: "#1f2937" }}>
          Timetable Management System
        </h2>
        <div style={{ color: "#6b7280", fontSize: "1.2rem", marginBottom: "1.5rem" }}>
          Comprehensive timetable and scheduling management for academic institutions
        </div>
        
        {/* Quick Stats */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
          gap: "1rem",
          marginBottom: "2rem"
        }}>
          <div style={{ 
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
            padding: "1.5rem", 
            borderRadius: 8, 
            color: "#fff"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <FaCalendarAlt />
              <span style={{ fontWeight: 600 }}>Total Schedules</span>
            </div>
            <div style={{ fontSize: "2rem", fontWeight: 700 }}>0</div>
          </div>
          
          <div style={{ 
            background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", 
            padding: "1.5rem", 
            borderRadius: 8, 
            color: "#fff"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <FaUser />
              <span style={{ fontWeight: 600 }}>Active Faculty</span>
            </div>
            <div style={{ fontSize: "2rem", fontWeight: 700 }}>0</div>
          </div>
          
          <div style={{ 
            background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)", 
            padding: "1.5rem", 
            borderRadius: 8, 
            color: "#fff"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <FaMapMarkerAlt />
              <span style={{ fontWeight: 600 }}>Available Rooms</span>
            </div>
            <div style={{ fontSize: "2rem", fontWeight: 700 }}>0</div>
          </div>
          
          <div style={{ 
            background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)", 
            padding: "1.5rem", 
            borderRadius: 8, 
            color: "#fff"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <FaExclamationTriangle />
              <span style={{ fontWeight: 600 }}>Conflicts Resolved</span>
            </div>
            <div style={{ fontSize: "2rem", fontWeight: 700 }}>0</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button
            onClick={() => setActiveSection("lecture")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.5rem",
              background: "#3b82f6",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "1rem"
            }}
          >
            <FaPlus />
            Add New Schedule
          </button>
          
          <button
            onClick={() => setActiveSection("room")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.5rem",
              background: "#10b981",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "1rem"
            }}
          >
            <FaMapMarkerAlt />
            Manage Rooms
          </button>
          
          <button
            onClick={() => setActiveSection("conflict")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.5rem",
              background: "#f59e0b",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "1rem"
            }}
          >
            <FaExclamationTriangle />
            Check Conflicts
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div
        style={{
          display: "flex",
          width: "100%",
          background: "#f8fafc",
          borderRadius: 12,
          marginBottom: "2rem",
          padding: "0.5rem",
          alignItems: "center",
          boxSizing: "border-box",
          border: "1px solid #e2e8f0"
        }}
      >
        <button
          onClick={() => setActiveSection("view")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            background: activeSection === "view" ? "#fff" : "transparent",
            color: activeSection === "view" ? "#111" : "#64748b",
            border: "none",
            borderRadius: 8,
            padding: "0.8rem 0",
            fontWeight: 600,
            fontSize: "1.05rem",
            boxShadow: activeSection === "view" ? "0 2px 4px rgba(0,0,0,0.1)" : "none",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          <FaTable style={{ fontSize: 18 }} />
          Timetable View
        </button>
        <button
          onClick={() => setActiveSection("lecture")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            background: activeSection === "lecture" ? "#fff" : "transparent",
            color: activeSection === "lecture" ? "#111" : "#64748b",
            border: "none",
            borderRadius: 8,
            padding: "0.8rem 0",
            fontWeight: 600,
            fontSize: "1.05rem",
            boxShadow: activeSection === "lecture" ? "0 2px 4px rgba(0,0,0,0.1)" : "none",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          <FaCalendarAlt style={{ fontSize: 18 }} />
          Schedule Management
        </button>
        <button
          onClick={() => setActiveSection("room")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            background: activeSection === "room" ? "#fff" : "transparent",
            color: activeSection === "room" ? "#111" : "#64748b",
            border: "none",
            borderRadius: 8,
            padding: "0.8rem 0",
            fontWeight: 600,
            fontSize: "1.05rem",
            boxShadow: activeSection === "room" ? "0 2px 4px rgba(0,0,0,0.1)" : "none",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          <FaMapMarkerAlt style={{ fontSize: 18 }} />
          Room Allocation
        </button>
        <button
          onClick={() => setActiveSection("faculty")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            background: activeSection === "faculty" ? "#fff" : "transparent",
            color: activeSection === "faculty" ? "#111" : "#64748b",
            border: "none",
            borderRadius: 8,
            padding: "0.8rem 0",
            fontWeight: 600,
            fontSize: "1.05rem",
            boxShadow: activeSection === "faculty" ? "0 2px 4px rgba(0,0,0,0.1)" : "none",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          <FaUser style={{ fontSize: 18 }} />
          Faculty Mapping
        </button>
        <button
          onClick={() => setActiveSection("conflict")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            background: activeSection === "conflict" ? "#fff" : "transparent",
            color: activeSection === "conflict" ? "#111" : "#64748b",
            border: "none",
            borderRadius: 8,
            padding: "0.8rem 0",
            fontWeight: 600,
            fontSize: "1.05rem",
            boxShadow: activeSection === "conflict" ? "0 2px 4px rgba(0,0,0,0.1)" : "none",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          <FaExclamationTriangle style={{ fontSize: 18 }} />
          Conflict Detection
        </button>
      </div>

      {/* Section Content */}
      <div>
        {sections.find(sec => sec.key === activeSection)?.component}
      </div>

      {/* Footer */}
      <div style={{ 
        marginTop: "3rem", 
        padding: "2rem", 
        background: "#f8fafc", 
        borderRadius: 12,
        border: "1px solid #e2e8f0",
        textAlign: "center"
      }}>
        <h3 style={{ color: "#374151", marginBottom: "1rem" }}>Timetable Management Features</h3>
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
          gap: "1.5rem",
          textAlign: "left"
        }}>
          <div>
            <h4 style={{ color: "#3b82f6", marginBottom: "0.5rem" }}>📅 Schedule Management</h4>
            <ul style={{ color: "#6b7280", fontSize: "0.9rem", lineHeight: 1.6 }}>
              <li>Create and manage lecture schedules</li>
              <li>Academic year and semester integration</li>
              <li>Department and course mapping</li>
              <li>Faculty assignment and workload tracking</li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: "#10b981", marginBottom: "0.5rem" }}>🏢 Room Allocation</h4>
            <ul style={{ color: "#6b7280", fontSize: "0.9rem", lineHeight: 1.6 }}>
              <li>Room capacity and facility management</li>
              <li>Availability tracking and booking</li>
              <li>Room type and equipment management</li>
              <li>Maintenance scheduling</li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: "#f59e0b", marginBottom: "0.5rem" }}>👨‍🏫 Faculty Management</h4>
            <ul style={{ color: "#6b7280", fontSize: "0.9rem", lineHeight: 1.6 }}>
              <li>Faculty-subject mapping</li>
              <li>Workload distribution</li>
              <li>Availability and preferences</li>
              <li>Performance tracking</li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: "#ef4444", marginBottom: "0.5rem" }}>⚠️ Conflict Detection</h4>
            <ul style={{ color: "#6b7280", fontSize: "0.9rem", lineHeight: 1.6 }}>
              <li>Automatic conflict detection</li>
              <li>Faculty and room availability checks</li>
              <li>Student group scheduling conflicts</li>
              <li>Real-time conflict resolution</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TimetablePage;