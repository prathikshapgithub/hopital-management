import React, { useState } from "react";
import StudentAttendanceSection from "./StudentAttendanceSection";
import FacultyAttendanceSection from "./FacultyAttendanceSection";
import AttendanceReportSection from "./AttendanceReportSection";
import { FaUserFriends, FaGraduationCap, FaFileAlt } from "react-icons/fa";

const sections = [
  {
    key: "student",
    title: "Student Attendance",
    desc: "Mark and view student attendance.",
    icon: <FaUserFriends size={28} color="#2563eb" style={{ background: "#e0e7ff", borderRadius: 8, padding: 6 }} />,
    component: <StudentAttendanceSection />
  },
  {
    key: "faculty",
    title: "Faculty Attendance",
    desc: "Mark and view faculty attendance.",
    icon: <FaGraduationCap size={28} color="#22c55e" style={{ background: "#dcfce7", borderRadius: 8, padding: 6 }} />,
    component: <FacultyAttendanceSection />
  },
  {
    key: "report",
    title: "Attendance Reports",
    desc: "Generate attendance reports.",
    icon: <FaFileAlt size={28} color="#a855f7" style={{ background: "#f3e8ff", borderRadius: 8, padding: 6 }} />,
    component: <AttendanceReportSection />
  }
];

function AttendancePage() {
  const [activeSection, setActiveSection] = useState("student");

  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", padding: "2rem 0" }}>
      <h2 style={{ fontWeight: 700, fontSize: "2rem", marginBottom: 0 }}>Attendance Management</h2>
      <div style={{ color: "#6b7280", fontSize: "1.1rem", marginBottom: "2rem" }}>
        Mark, view, and report attendance for students and faculty
      </div>
      {/* Card Tab Switcher */}
      <div style={{ display: "flex", gap: "2rem", marginBottom: "2.5rem" }}>
        {sections.map(sec => (
          <div
            key={sec.key}
            onClick={() => setActiveSection(sec.key)}
            style={{
              flex: 1,
              background: "#fff",
              borderRadius: 16,
              boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
              border: `2px solid ${activeSection === sec.key
                ? (sec.key === "student" ? "#2563eb" : sec.key === "faculty" ? "#22c55e" : "#a855f7")
                : "transparent"}`,
              cursor: "pointer",
              padding: "2rem 2rem 1.5rem 2rem",
              transition: "border 0.2s, box-shadow 0.2s",
              minWidth: 0
            }}
          >
            <div style={{ marginBottom: 18 }}>{sec.icon}</div>
            <div style={{ fontWeight: 700, fontSize: "1.2rem", marginBottom: 4 }}>{sec.title}</div>
            <div style={{ color: "#64748b", fontSize: "1rem" }}>{sec.desc}</div>
          </div>
        ))}
      </div>
      <div>
        {sections.find(sec => sec.key === activeSection)?.component}
      </div>
    </div>
  );
}

export default AttendancePage;