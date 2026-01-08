import React, { useEffect, useState } from "react";
import { fetchIssueRecords, returnBook, deleteIssueRecord } from "../../../apis/collegeApi";
import { FaTrash } from "react-icons/fa";

function LibraryIssueList({ refresh }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  const loadRecords = () => {
    setLoading(true);
    fetchIssueRecords()
      .then(res => {
        setRecords(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setRecords([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadRecords();
  }, [refresh]);

  const handleReturn = async (id) => {
    setActionLoading(id);
    try {
      await returnBook(id, { returnDate: new Date().toISOString().slice(0, 10) });
      loadRecords();
    } catch (error) {
      // handle error
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id) => {
    setActionLoading(id);
    try {
      await deleteIssueRecord(id);
      loadRecords();
    } catch (error) {
      // handle error
    } finally {
      setActionLoading(null);
    }
  };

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
      <div style={{ fontWeight: 700, fontSize: "1.2rem", marginBottom: "1rem" }}>Issue/Return Records</div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th style={{ padding: "0.75rem" }}>#</th>
              <th style={{ padding: "0.75rem" }}>Book</th>
              <th style={{ padding: "0.75rem" }}>Student</th>
              <th style={{ padding: "0.75rem" }}>Issue Date</th>
              <th style={{ padding: "0.75rem" }}>Due Date</th>
              <th style={{ padding: "0.75rem" }}>Return Date</th>
              <th style={{ padding: "0.75rem" }}>Status</th>
              <th style={{ padding: "0.75rem" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8} style={{ textAlign: "center", padding: "2rem" }}>
                  Loading...
                </td>
              </tr>
            ) : records.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: "center", padding: "2rem" }}>
                  No records found.
                </td>
              </tr>
            ) : (
              records.map((rec, idx) => (
                <tr key={rec._id}>
                  <td style={{ padding: "0.75rem" }}>{idx + 1}</td>
                  <td style={{ padding: "0.75rem" }}>{rec.book}</td>
                  <td style={{ padding: "0.75rem" }}>{rec.student}</td>
                  <td style={{ padding: "0.75rem" }}>{rec.issueDate}</td>
                  <td style={{ padding: "0.75rem" }}>{rec.dueDate}</td>
                  <td style={{ padding: "0.75rem" }}>{rec.returnDate || "-"}</td>
                  <td style={{ padding: "0.75rem" }}>{rec.returnDate ? "Returned" : "Issued"}</td>
                  <td style={{ padding: "0.75rem" }}>
                    {!rec.returnDate && (
                      <button
                        style={{
                          background: "#22c55e",
                          color: "#fff",
                          border: "none",
                          borderRadius: 6,
                          padding: "0.3rem 1rem",
                          marginRight: 8,
                          fontWeight: 500,
                          cursor: "pointer",
                        }}
                        onClick={() => handleReturn(rec._id)}
                        disabled={actionLoading === rec._id}
                      >
                        {actionLoading === rec._id ? "Returning..." : "Return"}
                      </button>
                    )}
                    <button
                      style={{
                        background: "#fff",
                        border: "1px solid #d1d5db",
                        borderRadius: 5,
                        padding: "0.3rem 0.5rem",
                        cursor: "pointer",
                      }}
                      title="Delete"
                      onClick={() => handleDelete(rec._id)}
                      disabled={actionLoading === rec._id}
                    >
                      {actionLoading === rec._id ? (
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

export default LibraryIssueList;