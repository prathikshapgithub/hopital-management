import React, { useState, useEffect } from "react";
import HostelResidentsForm from "./HostelResidentsForm";
import HostelResidentsList from "./HostelResidentsList";
import { fetchHostels } from "../../../apis/hostelApi";
import { FaBuilding, FaUsers, FaMapMarkerAlt } from "react-icons/fa";

function HostelResidentsPage() {
  const [hostels, setHostels] = useState([]);
  const [selectedHostel, setSelectedHostel] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHostels();
  }, []);

  const loadHostels = async () => {
    try {
      setLoading(true);
      const response = await fetchHostels();
      setHostels(response.data || []);
    } catch (error) {
      console.error("Error loading hostels:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleHostelSelect = (hostel) => {
    setSelectedHostel(hostel);
    setShowForm(false);
    setEditData(null);
  };

  const handleBackToHostels = () => {
    setSelectedHostel(null);
    setShowForm(false);
    setEditData(null);
  };

  const handleEdit = (resident) => {
    setEditData(resident);
    setShowForm(true);
  };

  const handleSuccess = () => {
    setRefresh(r => !r);
    setShowForm(false);
    setEditData(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditData(null);
  };

  if (loading) {
    return (
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "2rem 0" }}>
        <div className="text-center py-4">
          <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
          Loading hostels...
        </div>
      </div>
    );
  }

  // Show hostel selection if no hostel is selected
  if (!selectedHostel) {
    return (
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "2rem 0" }}>
        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ fontWeight: 700, fontSize: "2.2rem", marginBottom: 0 }}>Hostel Residents</h1>
          <div style={{ color: "#6b7280", fontSize: "1.1rem" }}>
            Select a hostel to manage its residents
          </div>
        </div>

        {/* Hostels List */}
        <div
          style={{
            background: "#fff",
            borderRadius: 10,
            padding: "1.5rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}
        >
          <div style={{ fontWeight: 700, fontSize: "1.3rem", marginBottom: "1.5rem" }}>
            Available Hostels
            <span style={{ color: "#6b7280", fontWeight: 400, fontSize: "1rem", marginLeft: 8 }}>
              Total: {hostels.length} hostels
            </span>
          </div>

          {hostels.length === 0 ? (
            <div style={{ color: "#888", textAlign: "center", padding: "2rem" }}>
              No hostels found. Please add hostels first.
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {hostels.map(hostel => (
                <div
                  key={hostel._id}
                  style={{
                    background: "#f9fafb",
                    border: "1px solid #e5e7eb",
                    borderRadius: 10,
                    padding: "1.5rem",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "0 1px 2px rgba(0,0,0,0.02)";
                  }}
                  onClick={() => handleHostelSelect(hostel)}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                    <div
                      style={{
                        background: "#e0e7ff",
                        borderRadius: "50%",
                        width: "3rem",
                        height: "3rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <FaBuilding size={20} color="#2563eb" />
                    </div>
                    <div>
                      <h3 style={{ fontWeight: 600, fontSize: "1.2rem", margin: 0, color: "#1f2937" }}>
                        {hostel.name}
                      </h3>
                      <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.9rem", color: "#6b7280", marginTop: "4px" }}>
                        <FaMapMarkerAlt size={12} />
                        {hostel.location}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.95rem", color: "#374151" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <FaUsers size={14} />
                      <span>Capacity: {hostel.capacity}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <FaUsers size={14} />
                      <span>Residents: {hostel.students?.length || 0}</span>
                    </div>
                  </div>

                  <div style={{ 
                    marginTop: "1rem", 
                    padding: "0.5rem 1rem", 
                    background: "#2563eb", 
                    color: "#fff", 
                    borderRadius: 6, 
                    textAlign: "center",
                    fontSize: "0.9rem",
                    fontWeight: 500
                  }}>
                    Click to manage residents
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Show residents for selected hostel
  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", padding: "2rem 0" }}>
      {/* Header with back button */}
      <div style={{ marginBottom: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <button
            onClick={handleBackToHostels}
            style={{
              background: "none",
              border: "none",
              color: "#2563eb",
              fontSize: "1rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "0.5rem"
            }}
          >
            ← Back to Hostels
          </button>
          <h1 style={{ fontWeight: 700, fontSize: "2.2rem", marginBottom: 0 }}>
            {selectedHostel.name} - Residents
          </h1>
          <div style={{ color: "#6b7280", fontSize: "1.1rem" }}>
            {selectedHostel.location} • Capacity: {selectedHostel.capacity} • Current Residents: {selectedHostel.students?.length || 0}
          </div>
        </div>
        <button
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "0.6rem 1.5rem",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}
          onClick={() => setShowForm(true)}
        >
          + Add Resident
        </button>
      </div>

      {/* Resident List */}
      <HostelResidentsList 
        key={refresh} 
        onEdit={handleEdit}
        hostelId={selectedHostel._id}
      />

      {/* Modal for Resident Form */}
      {showForm && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "2rem"
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 10,
              padding: "2rem",
              maxWidth: 800,
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <div style={{ fontWeight: 600, fontSize: "1.3rem", color: "#2563eb" }}>
                {editData ? "Edit Resident" : `Add New Resident to ${selectedHostel.name}`}
              </div>
              <button
                onClick={handleCancel}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "1.5rem",
                  cursor: "pointer",
                  color: "#6b7280",
                  padding: "0.5rem"
                }}
              >
                ×
              </button>
            </div>
            <HostelResidentsForm
              editData={editData}
              onSuccess={handleSuccess}
              onCancel={handleCancel}
              showCancel
              selectedHostel={selectedHostel}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default HostelResidentsPage; 