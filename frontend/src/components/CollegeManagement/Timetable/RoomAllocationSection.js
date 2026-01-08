import React, { useState } from "react";
import RoomAllocationForm from "./RoomAllocationForm";
import RoomAllocationList from "./RoomAllocationList";

function RoomAllocationSection() {
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h3 style={{ fontWeight: 700, fontSize: "1.3rem", marginBottom: 0 }}>Room/Lab Allocation</h3>
          <div style={{ color: "#6b7280", fontSize: "1rem" }}>
            Allocate rooms and labs for lectures
          </div>
        </div>
        <button
          style={{
            background: "#22c55e",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "0.5rem 1.2rem",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
            display: showForm ? "none" : "block"
          }}
          onClick={() => setShowForm(true)}
        >
          + Allocate Room/Lab
        </button>
      </div>
      {showForm && (
        <div
          style={{
            background: "#dcfce7",
            borderRadius: 10,
            padding: "1.5rem",
            marginBottom: "2rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            border: "1px solid #bbf7d0"
          }}
        >
          <div style={{ fontWeight: 600, fontSize: "1.1rem", color: "#22c55e", marginBottom: "1rem" }}>
            Allocate Room/Lab
          </div>
          <RoomAllocationForm
            onSuccess={() => {
              setRefresh(r => !r);
              setShowForm(false);
            }}
            onCancel={() => setShowForm(false)}
            showCancel
          />
        </div>
      )}
      <RoomAllocationList refresh={refresh} />
    </div>
  );
}

export default RoomAllocationSection;