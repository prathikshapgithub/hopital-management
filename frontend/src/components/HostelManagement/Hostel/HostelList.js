import React, { useEffect, useState } from "react";
import { fetchHostels, deleteHostel } from "../../../apis/hostelApi";
import { FaEdit, FaTrash, FaBuilding, FaMapMarkerAlt, FaUsers, FaBed, FaEnvelope, FaPhone, FaCalendarAlt } from "react-icons/fa";

function HostelList({ onEdit }) {
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadHostels = () => {
    setLoading(true);
    fetchHostels()
      .then(res => {
        setHostels(Array.isArray(res.data) ? res.data : []);
        setError(null);
      })
      .catch(() => {
        setHostels([]);
        setError("Failed to load hostels. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadHostels();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this hostel?")) {
      return;
    }
    
    setDeleteLoading(id);
    try {
      await deleteHostel(id);
      loadHostels();
    } catch (error) {
      setError(error.response?.data?.error || "Failed to delete hostel. Please try again.");
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleEdit = (hostel) => {
    if (onEdit) {
      onEdit(hostel);
    }
  };

  const filteredHostels = hostels.filter(hostel =>
    hostel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hostel.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          All Hostels
          <span style={{ color: "#6b7280", fontWeight: 400, fontSize: "1rem", marginLeft: 8 }}>
            Total: {hostels.length} hostels
          </span>
        </div>
        <input
          type="text"
          placeholder="Search hostels by name or location..."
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
          Loading hostels...
        </div>
      ) : filteredHostels.length === 0 ? (
        <div style={{ color: "#888", textAlign: "center", padding: "2rem" }}>
          {searchTerm ? "No hostels match your search" : "No hostels found. Add one to get started."}
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {filteredHostels.map(hostel => (
            <div
              key={hostel._id || hostel.id}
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
              {/* Header with name and actions */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "1.1rem", color: "#1f2937" }}>
                    {hostel.name}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.9rem", color: "#6b7280", marginTop: "2px" }}>
                    <FaMapMarkerAlt size={12} />
                    {hostel.location}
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
                    title="Edit Hostel"
                    onClick={() => handleEdit(hostel)}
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
                    title="Delete Hostel"
                    onClick={() => handleDelete(hostel._id || hostel.id)}
                    disabled={deleteLoading === (hostel._id || hostel.id)}
                  >
                    {deleteLoading === (hostel._id || hostel.id) ? (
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
                    background: hostel.status === 'Active' ? "#dcfce7" : hostel.status === 'Under Maintenance' ? "#fef3c7" : "#fee2e2",
                    color: hostel.status === 'Active' ? "#166534" : hostel.status === 'Under Maintenance' ? "#92400e" : "#991b1b",
                    padding: "0.2rem 0.6rem",
                    borderRadius: "12px",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                  }}
                >
                  {hostel.status || 'Active'}
                </div>
              </div>

              {/* Capacity and Rooms */}
              <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.97rem", color: "#374151" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <FaUsers size={14} />
                  <span>Capacity: {hostel.capacity}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <FaBed size={14} />
                  <span>Rooms: {hostel.totalRooms}</span>
                </div>
              </div>

              {/* Description */}
              {hostel.description && (
                <div style={{ fontSize: "0.9rem", color: "#6b7280", lineHeight: "1.4" }}>
                  {hostel.description.length > 100 
                    ? `${hostel.description.substring(0, 100)}...` 
                    : hostel.description}
                </div>
              )}

              {/* Contact Information */}
              {(hostel.contactInfo?.email || hostel.contactInfo?.phone) && (
                <div style={{ fontSize: "0.85rem", color: "#6b7280" }}>
                  {hostel.contactInfo.email && (
                    <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "2px" }}>
                      <FaEnvelope size={12} />
                      {hostel.contactInfo.email}
                    </div>
                  )}
                  {hostel.contactInfo.phone && (
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <FaPhone size={12} />
                      {hostel.contactInfo.phone}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HostelList;