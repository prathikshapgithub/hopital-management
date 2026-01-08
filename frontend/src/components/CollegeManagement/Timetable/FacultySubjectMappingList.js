import React, { useEffect, useState } from "react";
import { fetchFacultySubjectMappings, deleteFacultySubjectMapping } from "../../../apis/collegeApi";
import { FaEdit, FaTrash } from "react-icons/fa";

function FacultySubjectMappingList({ refresh }) {
  const [mappings, setMappings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadMappings = () => {
    setLoading(true);
    fetchFacultySubjectMappings()
      .then(res => {
        setMappings(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setMappings([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadMappings();
  }, [refresh]);

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 10,
        padding: "1.5rem",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        marginBottom: "2rem"
      }}
    >
      <div style={{ fontWeight: 700, fontSize: "1.2rem", marginBottom: "1rem" }}>Faculty Assignments</div>
      <div style={{ color: "#6b7280", fontSize: "1rem", marginBottom: "1.5rem" }}>
        All faculty-subject mappings
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th style={{ padding: "0.75rem" }}>#</th>
              <th style={{ padding: "0.75rem" }}>Faculty</th>
              <th style={{ padding: "0.75rem" }}>Subject</th>
              <th style={{ padding: "0.75rem" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} style={{ textAlign: "center", padding: "2rem" }}>
                  Loading...
                </td>
              </tr>
            ) : mappings.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: "center", padding: "2rem" }}>
                  No mappings found.
                </td>
              </tr>
            ) : (
              mappings.map((map, idx) => (
                <tr key={map._id}>
                  <td style={{ padding: "0.75rem" }}>{idx + 1}</td>
                  <td style={{ padding: "0.75rem" }}>{map.faculty}</td>
                  <td style={{ padding: "0.75rem" }}>{map.subject}</td>
                  <td style={{ padding: "0.75rem" }}>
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
                      <FaEdit color="#a855f7" />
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
                        setDeleteLoading(map._id);
                        deleteFacultySubjectMapping(map._id).then(loadMappings).finally(() => setDeleteLoading(null));
                      }}
                      disabled={deleteLoading === map._id}
                    >
                      {deleteLoading === map._id ? (
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      ) : (
                        <FaTrash color="#ef4444" />
                      )}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FacultySubjectMappingList;