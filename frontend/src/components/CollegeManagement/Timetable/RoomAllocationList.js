import React, { useEffect, useState } from "react";
import { fetchRoomAllocations, deleteRoomAllocation } from "../../../apis/collegeApi";
import { FaEdit, FaTrash } from "react-icons/fa";

function RoomAllocationList({ refresh }) {
  const [allocations, setAllocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadAllocations = () => {
    setLoading(true);
    fetchRoomAllocations()
      .then(res => {
        setAllocations(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setAllocations([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadAllocations();
  }, [refresh]);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}
    >
      {loading ? (
        <div style={{ textAlign: "center", padding: "2rem" }}>Loading...</div>
      ) : allocations.length === 0 ? (
        <div style={{ textAlign: "center", padding: "2rem" }}>No rooms/labs allocated yet.</div>
      ) : (
        allocations.map((alloc) => (
          <div
            key={alloc._id}
            style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: 10,
              padding: "1.2rem 1rem",
              boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
              display: "flex",
              flexDirection: "column",
              gap: "0.7rem",
              position: "relative",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 600, fontSize: "1.1rem" }}>{alloc.room}</div>
              <span
                style={{
                  background: alloc.status === "Occupied" ? "#fecaca" : "#bbf7d0",
                  color: alloc.status === "Occupied" ? "#ef4444" : "#16a34a",
                  borderRadius: 6,
                  padding: "0.2rem 0.7rem",
                  fontWeight: 500,
                  fontSize: "0.97rem",
                }}
              >
                {alloc.status || "Available"}
              </span>
            </div>
            <div>
              Type{" "}
              <span
                style={{
                  background: "#f3f4f6",
                  color: "#222",
                  borderRadius: 6,
                  padding: "0.2rem 0.7rem",
                  fontWeight: 500,
                  fontSize: "0.97rem",
                  marginLeft: 4,
                }}
              >
                {alloc.type}
              </span>
            </div>
            <div>
              Capacity{" "}
              <span style={{ fontWeight: 700, marginLeft: 4 }}>{alloc.capacity} students</span>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
              <button
                style={{
                  background: "#fff",
                  border: "1px solid #d1d5db",
                  borderRadius: 5,
                  padding: "0.3rem 0.5rem",
                  cursor: "pointer",
                  marginRight: 8,
                }}
                title="Edit"
              >
                <FaEdit color="#22c55e" />
              </button>
              <button
                style={{
                  background: "#fff",
                  border: "1px solid #d1d5db",
                  borderRadius: 5,
                  padding: "0.3rem 0.5rem",
                  cursor: "pointer",
                }}
                title="Delete"
                onClick={() => {
                  setDeleteLoading(alloc._id);
                  deleteRoomAllocation(alloc._id).then(loadAllocations).finally(() => setDeleteLoading(null));
                }}
                disabled={deleteLoading === alloc._id}
              >
                {deleteLoading === alloc._id ? (
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                ) : (
                  <FaTrash color="#ef4444" />
                )}
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default RoomAllocationList;