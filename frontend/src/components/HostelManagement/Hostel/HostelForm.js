import React, { useState, useEffect } from "react";
import { createHostel, updateHostel } from "../../../apis/hostelApi";

function HostelForm({ onSuccess, onCancel, showCancel, editData }) {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    capacity: "",
    totalRooms: "",
    description: "",
    contactInfo: {
      email: "",
      phone: "",
      address: ""
    },
    facilities: [],
    status: "Active"
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editData) {
      setFormData({
        name: editData.name || "",
        location: editData.location || "",
        capacity: editData.capacity || "",
        totalRooms: editData.totalRooms || "",
        description: editData.description || "",
        contactInfo: {
          email: editData.contactInfo?.email || "",
          phone: editData.contactInfo?.phone || "",
          address: editData.contactInfo?.address || ""
        },
        facilities: editData.facilities || [],
        status: editData.status || "Active"
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('contactInfo.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        contactInfo: {
          ...prev.contactInfo,
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editData) {
        await updateHostel(editData._id, formData);
      } else {
        await createHostel(formData);
      }
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error saving hostel:", error);
      alert(error.response?.data?.error || "Error saving hostel");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: "100%" }}>
      {/* Basic Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Basic Information
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Hostel Name *
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter hostel name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            />
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Location *
            </label>
            <input
              type="text"
              name="location"
              placeholder="Enter hostel location"
              value={formData.location}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            />
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Capacity *
            </label>
            <input
              type="number"
              name="capacity"
              placeholder="Enter total capacity"
              value={formData.capacity}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            />
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Total Rooms *
            </label>
            <input
              type="number"
              name="totalRooms"
              placeholder="Enter total rooms"
              value={formData.totalRooms}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            />
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Under Maintenance">Under Maintenance</option>
            </select>
          </div>
        </div>
        <div style={{ marginTop: "1rem" }}>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Description
          </label>
          <textarea
            name="description"
            placeholder="Enter hostel description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
              resize: "vertical"
            }}
          />
        </div>
      </div>

      {/* Contact Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Contact Information
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Contact Email
            </label>
            <input
              type="email"
              name="contactInfo.email"
              placeholder="Enter contact email"
              value={formData.contactInfo.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            />
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Contact Phone
            </label>
            <input
              type="tel"
              name="contactInfo.phone"
              placeholder="Enter contact phone"
              value={formData.contactInfo.phone}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            />
          </div>
        </div>
        <div style={{ marginTop: "1rem" }}>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Address
          </label>
          <textarea
            name="contactInfo.address"
            placeholder="Enter hostel address"
            value={formData.contactInfo.address}
            onChange={handleChange}
            rows="2"
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
              resize: "vertical"
            }}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
        {showCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              background: "#fff",
              color: "#374151",
              border: "1px solid #d1d5db",
              borderRadius: 6,
              padding: "0.7rem 1.5rem",
              fontWeight: 600,
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "0.7rem 1.5rem",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Saving..." : (editData ? "Update Hostel" : "Add Hostel")}
        </button>
      </div>
    </form>
  );
}

export default HostelForm;