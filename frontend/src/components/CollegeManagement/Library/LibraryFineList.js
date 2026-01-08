import React, { useEffect, useState } from "react";
import { fetchFines, deleteFine } from "../../../apis/collegeApi";
import { FaTrash } from "react-icons/fa";

function LibraryFineList({ refresh }) {
    const [fines, setFines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteLoading, setDeleteLoading] = useState(null);

    const loadFines = () => {
        setLoading(true);
        fetchFines()
            .then(res => {
                setFines(Array.isArray(res.data) ? res.data : []);
                setLoading(false);
            })
            .catch(() => {
                setFines([]);
                setLoading(false);
            });
    };

    useEffect(() => {
        loadFines();
    }, [refresh]);

    const handleDelete = async (id) => {
        setDeleteLoading(id);
        try {
            await deleteFine(id);
            loadFines();
        } catch (error) {
            // handle error
        } finally {
            setDeleteLoading(null);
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
            <div style={{ fontWeight: 700, fontSize: "1.2rem", marginBottom: "1rem" }}>Fine Records</div>
            <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ background: "#f3f4f6" }}>
                            <th style={{ padding: "0.75rem" }}>#</th>
                            <th style={{ padding: "0.75rem" }}>Student</th>
                            <th style={{ padding: "0.75rem" }}>Book</th>
                            <th style={{ padding: "0.75rem" }}>Amount</th>
                            <th style={{ padding: "0.75rem" }}>Reason</th>
                            <th style={{ padding: "0.75rem" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={6} style={{ textAlign: "center", padding: "2rem" }}>
                                    Loading...
                                </td>
                            </tr>
                        ) : fines.length === 0 ? (
                            <tr>
                                <td colSpan={6} style={{ textAlign: "center", padding: "2rem" }}>
                                    No fines found.
                                </td>
                            </tr>
                        ) : (
                            fines.map((fine, idx) => (
                                <tr key={fine._id}>
                                    <td style={{ padding: "0.75rem" }}>{idx + 1}</td>
                                    <td style={{ padding: "0.75rem" }}>{fine.student}</td>
                                    <td style={{ padding: "0.75rem" }}>{fine.book}</td>
                                    <td style={{ padding: "0.75rem" }}>{fine.amount}</td>
                                    <td style={{ padding: "0.75rem" }}>{fine.reason}</td>
                                    <td style={{ padding: "0.75rem" }}>
                                        <button
                                            style={{
                                                background: "#fff",
                                                border: "1px solid #d1d5db",
                                                borderRadius: 5,
                                                padding: "0.3rem 0.5rem",
                                                cursor: "pointer",
                                            }}
                                            title="Delete"
                                            onClick={() => handleDelete(fine._id)}
                                            disabled={deleteLoading === fine._id}
                                        >
                                            {deleteLoading === fine._id ? (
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

export default LibraryFineList;