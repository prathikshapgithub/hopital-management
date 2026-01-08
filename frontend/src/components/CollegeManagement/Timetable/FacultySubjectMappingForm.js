import React, { useState } from "react";
import { createFacultySubjectMapping } from "../../../apis/collegeApi";

function FacultySubjectMappingForm({ onSuccess, onCancel, showCancel }) {
  const [form, setForm] = useState({
    faculty: "",
    subject: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await createFacultySubjectMapping(form);
      setForm({ faculty: "", subject: "" });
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
          name="faculty"
          placeholder="Enter faculty name"
          value={form.faculty}
          onChange={handleChange}
          required
          style={{ flex: 1, minWidth: 180, padding: "0.7rem 1rem", borderRadius: 6, border: "1px solid #d1d5db", fontSize: "1rem" }}
        />
        <input
          name="subject"
          placeholder="Enter subject"
          value={form.subject}
          onChange={handleChange}
          required
          style={{ flex: 1, minWidth: 180, padding: "0.7rem 1rem", borderRadius: 6, border: "1px solid #d1d5db", fontSize: "1rem" }}
        />
      </div>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#a855f7",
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
          {loading ? "Mapping..." : "Map Faculty to Subject"}
        </button>
        {showCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              background: "#fff",
              color: "#a855f7",
              border: "1px solid #a855f7",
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

export default FacultySubjectMappingForm;