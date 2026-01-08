import React, { useEffect, useState } from "react";
import { fetchHostelResidents, deleteHostelResident, getResidentsByHostel } from "../../../apis/hostelApi";
import { FaEdit, FaTrash, FaUser, FaBuilding, FaBed, FaPhone, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

function HostelResidentsList({ onEdit, hostelId }) {
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadResidents = () => {
    setLoading(true);
    const apiCall = hostelId ? getResidentsByHostel(hostelId) : fetchHostelResidents();
    
    apiCall
      .then(res => {
        setResidents(Array.isArray(res.data) ? res.data : []);
        setError(null);
      })
      .catch(() => {
        setResidents([]);
        setError("Failed to load residents. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadResidents();
  }, [hostelId]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to remove this resident from the hostel?")) {
      return;
    }
    
    setDeleteLoading(id);
    try {
      await deleteHostelResident(id);
      loadResidents();
    } catch (error) {
      setError(error.response?.data?.error || "Failed to remove resident. Please try again.");
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleEdit = (resident) => {
    if (onEdit) {
      onEdit(resident);
    }
  };

  const filteredResidents = residents.filter(resident =>
    resident.student?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resident.student?.rollNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resident.roomNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    if (!dateString) return "Not specified";
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return { background: "#dcfce7", color: "#166534" };
      case 'Inactive': return { background: "#fee2e2", color: "#991b1b" };
      case 'Temporary Leave': return { background: "#fef3c7", color: "#92400e" };
      case 'Graduated': return { background: "#e0e7ff", color: "#3730a3" };
      default: return { background: "#e5e7eb", color: "#374151" };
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div style={{ fontWeight: 700, fontSize: "1.3rem" }}>
          {hostelId ? "Hostel Residents" : "All Residents"}
          <span style={{ color: "#6b7280", fontWeight: 400, fontSize: "1rem", marginLeft: 8 }}>
            Total: {residents.length} residents
          </span>
        </div>
        <input
          type="text"
          placeholder="Search residents by name, roll number, or room..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "0.6rem 1rem",
            borderRadius: 6,
            border: "1px solid #d1d5db",
            fontSize: "1rem",
            width: 280,
          }}
        />
      </div>

      {error && (
        <div style={{ color: "#b91c1c", background: "#fee2e2", padding: "0.75rem", borderRadius: 6, marginBottom: 16 }}>
          {error}
        </div>
      )}
      
      {loading ? (
        <div className="text-center py-4">
          <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
          Loading residents...
        </div>
      ) : filteredResidents.length === 0 ? (
        <div style={{ color: "#888", textAlign: "center", padding: "2rem" }}>
          {searchTerm ? "No residents match your search" : "No residents found. Add one to get started."}
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {filteredResidents.map(resident => (
            <div
              key={resident._id || resident.id}
              style={{
                background: "#f9fafb",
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
              {/* Header with student info and actions */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "1.1rem", color: "#1f2937" }}>
                    {resident.student?.name || "Unknown Student"}
                  </div>
                  <div style={{ fontSize: "0.9rem", color: "#6b7280", marginTop: "2px" }}>
                    Roll No: {resident.student?.rollNumber || "N/A"}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button
                    style={{
                      background: "#fff",
                      border: "1px solid #d1d5db",
                      borderRadius: 5,
                      padding: "0.3rem 0.5rem",
                      cursor: "pointer",
                    }}
                    title="Edit Resident"
                    onClick={() => handleEdit(resident)}
                  >
                    <FaEdit color="#2563eb" />
                  </button>
                  <button
                    style={{
                      background: "#fff",
                      border: "1px solid #d1d5db",
                      borderRadius: 5,
                      padding: "0.3rem 0.5rem",
                      cursor: "pointer",
                    }}
                    title="Remove Resident"
                    onClick={() => handleDelete(resident._id || resident.id)}
                    disabled={deleteLoading === (resident._id || resident.id)}
                  >
                    {deleteLoading === (resident._id || resident.id) ? (
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    ) : (
                      <FaTrash color="#ef4444" />
                    )}
                  </button>
                </div>
              </div>

              {/* Status Badge */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <div
                  style={{
                    ...getStatusColor(resident.status),
                    padding: "0.2rem 0.6rem",
                    borderRadius: "12px",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                  }}
                >
                  {resident.status || 'Active'}
                </div>
              </div>

              {/* Room Information */}
              <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.97rem", color: "#374151" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <FaBed size={14} />
                  <span>Room {resident.roomNumber || "N/A"}</span>
                </div>
              </div>

              {/* Hostel Information (only show if not filtering by hostel) */}
              {!hostelId && resident.hostel?.name && (
                <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.9rem", color: "#6b7280" }}>
                  <FaBuilding size={12} />
                  {resident.hostel.name}
                  {resident.hostel.location && (
                    <span style={{ marginLeft: "4px" }}>
                      ({resident.hostel.location})
                    </span>
                  )}
                </div>
              )}

              {/* Check-in/Check-out Dates */}
              <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.9rem", color: "#6b7280" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <FaCalendarAlt size={12} />
                  <span>Check-in: {formatDate(resident.checkInDate)}</span>
                </div>
                {resident.checkOutDate && (
                  <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <FaCalendarAlt size={12} />
                    <span>Check-out: {formatDate(resident.checkOutDate)}</span>
                  </div>
                )}
              </div>

              {/* Emergency Contact */}
              {resident.emergencyContact?.name && (
                <div style={{ fontSize: "0.85rem", color: "#6b7280" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "2px" }}>
                    <FaUser size={12} />
                    {resident.emergencyContact.name} ({resident.emergencyContact.relationship})
                  </div>
                  {resident.emergencyContact.phone && (
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <FaPhone size={12} />
                      {resident.emergencyContact.phone}
                    </div>
                  )}
                </div>
              )}

              {/* Special Requirements */}
              {resident.specialRequirements && (
                <div style={{ fontSize: "0.9rem", color: "#6b7280", lineHeight: "1.4" }}>
                  <strong>Special Requirements:</strong> {resident.specialRequirements}
                </div>
              )}

              {/* Notes */}
              {resident.notes && (
                <div style={{ fontSize: "0.9rem", color: "#6b7280", lineHeight: "1.4" }}>
                  <strong>Notes:</strong> {resident.notes}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HostelResidentsList; 