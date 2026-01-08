import React, { useState } from "react";
import { issueBook } from "../../../apis/collegeApi";

function LibraryIssueForm({ onSuccess, onCancel, showCancel }) {
  const [form, setForm] = useState({
    book: "",
    student: "",
    issueDate: "",
    dueDate: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await issueBook(form);
      setForm({ book: "", student: "", issueDate: "", dueDate: "" });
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
          name="book"
          placeholder="Book Title/ID"
          value={form.book}
          onChange={handleChange}
          required
          style={{ flex: 1, minWidth: 160, padding: "0.7rem 1rem", borderRadius: 6, border: "1px solid #d1d5db", fontSize: "1rem" }}
        />
        <input
          name="student"
          placeholder="Student Name/ID"
          value={form.student}
          onChange={handleChange}
          required
          style={{ flex: 1, minWidth: 140, padding: "0.7rem 1rem", borderRadius: 6, border: "1px solid #d1d5db", fontSize: "1rem" }}
        />
        <input
          type="date"
          name="issueDate"
          value={form.issueDate}
          onChange={handleChange}
          required
          style={{ flex: 1, minWidth: 120, padding: "0.7rem 1rem", borderRadius: 6, border: "1px solid #d1d5db", fontSize: "1rem" }}
        />
        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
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
          {loading ? "Issuing..." : "Issue Book"}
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

export default LibraryIssueForm;