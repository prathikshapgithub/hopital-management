import React, { useState } from "react";
import { addFine } from "../../../apis/collegeApi";

function LibraryFineForm({ onSuccess, onCancel, showCancel }) {
  const [form, setForm] = useState({
    student: "",
    book: "",
    amount: "",
    reason: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await addFine(form);
      setForm({ student: "", book: "", amount: "", reason: "" });
      if (onSuccess) onSuccess();
    } catch (error) {
      // handle error
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: "100%", marginBottom: 24 }}>
      <div style={{ display: "flex", gap: "1rem", marginBottom: 16, flexWrap: "wrap" }}>
        <input
          name="student"
          placeholder="Student Name/ID"
          value={form.student}
          onChange={handleChange}
          required
          style={{ flex: 1, minWidth: 160, padding: "0.7rem 1rem", borderRadius: 6, border: "1px solid #d1d5db", fontSize: "1rem" }}
        />
        <input
          name="book"
          placeholder="Book Title/ID"
          value={form.book}
          onChange={handleChange}
          required
          style={{ flex: 1, minWidth: 140, padding: "0.7rem 1rem", borderRadius: 6, border: "1px solid #d1d5db", fontSize: "1rem" }}
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
          style={{ flex: 1, minWidth: 100, padding: "0.7rem 1rem", borderRadius: 6, border: "1px solid #d1d5db", fontSize: "1rem" }}
        />
        <input
          name="reason"
          placeholder="Reason"
          value={form.reason}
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
            background: "#ef4444",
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
          {loading ? "Adding..." : "Add Fine"}
        </button>
        {showCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              background: "#fff",
              color: "#ef4444",
              border: "1px solid #ef4444",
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

export default LibraryFineForm;