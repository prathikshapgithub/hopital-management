import React, { useState } from "react";
import InventorySection from "./InventorySection";
import IssueReturnSection from "./IssueReturnSection";
import FineManagementSection from "./FineManagementSection";
import { FaBookOpen, FaBook, FaDollarSign } from "react-icons/fa";

const sections = [
  {
    key: "inventory",
    title: "Library Inventory",
    desc: "Manage books and inventory.",
    icon: <FaBookOpen size={28} color="#2563eb" style={{ background: "#e0e7ff", borderRadius: 8, padding: 6 }} />,
    component: <InventorySection />
  },
  {
    key: "issue",
    title: "Issue/Return Records",
    desc: "Manage book issue and return.",
    icon: <FaBook size={28} color="#22c55e" style={{ background: "#dcfce7", borderRadius: 8, padding: 6 }} />,
    component: <IssueReturnSection />
  },
  {
    key: "fine",
    title: "Fine Management",
    desc: "Manage fines for late returns.",
    icon: <FaDollarSign size={28} color="#ef4444" style={{ background: "#fee2e2", borderRadius: 8, padding: 6 }} />,
    component: <FineManagementSection />
  }
];

function LibraryPage() {
  const [activeSection, setActiveSection] = useState("inventory");

  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", padding: "2rem 0" }}>
      <h2 style={{ fontWeight: 700, fontSize: "2rem", marginBottom: 0 }}>Library Management</h2>
      <div style={{ color: "#6b7280", fontSize: "1.1rem", marginBottom: "2rem" }}>
        Manage library inventory, book issues/returns, and fines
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
                ? (sec.key === "inventory" ? "#2563eb" : sec.key === "issue" ? "#22c55e" : "#ef4444")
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
export default LibraryPage;
