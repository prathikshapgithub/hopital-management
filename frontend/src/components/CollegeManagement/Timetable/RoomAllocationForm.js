import React, { useState } from "react";
import { createRoomAllocation } from "../../../apis/collegeApi";

function RoomAllocationForm({ onSuccess, onCancel, showCancel }) {
  const [form, setForm] = useState({
    room: "",
    type: "",
    capacity: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await createRoomAllocation(form);
      setForm({ room: "", type: "", capacity: "" });
      if (onSuccess) onSuccess();
    } catch (error) {
      // handle error
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: "100%" }}>
      <div style={{ display: "flex", gap: "1rem", marginBottom: 16, flexWrap: "wrap" }}>
        <input
          name="room"
          placeholder="Enter room/lab name"
          value={form.room}
          onChange={handleChange}
          required
          style={{ flex: 1, minWidth: 180, padding: "0.7rem 1rem", borderRadius: 6, border: "1px solid #d1d5db", fontSize: "1rem" }}
        />
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          required
          style={{ flex: 1, minWidth: 140, padding: "0.7rem 1rem", borderRadius: 6, border: "1px solid #d1d5db", fontSize: "1rem" }}
        >
          <option value="">Select Type</option>
          <option value="Classroom">Classroom</option>
          <option value="Laboratory">Laboratory</option>
        </select>
        <input
          type="number"
          name="capacity"
          placeholder="Enter capacity"
          value={form.capacity}
          onChange={handleChange}
          required
          style={{ flex: 1, minWidth: 120, padding: "0.7rem 1rem", borderRadius: 6, border: "1px solid #d1d5db", fontSize: "1rem" }}
        />
      </div>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#22c55e",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "0.6rem 1.5rem",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
            minWidth: 120,
          }}
        >
          {loading ? "Allocating..." : "Allocate Room/Lab"}
        </button>
        {showCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              background: "#fff",
              color: "#22c55e",
              border: "1px solid #22c55e",
              borderRadius: 6,
              padding: "0.6rem 1.5rem",
              fontWeight: 600,
              fontSize: "1rem",
              cursor: "pointer",
              minWidth: 100,
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default RoomAllocationForm;