import React, { useState, useEffect } from "react";
import { createDepartment, updateDepartment } from "../../../apis/collegeApi";

function DepartmentForm({ onSuccess, onCancel, showCancel, editData }) {
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    description: "",
    established: "",
    headOfDepartment: {
      name: "",
      email: "",
      phone: ""
    },
    contactInfo: {
      email: "",
      phone: "",
      location: ""
    },
    status: "Active"
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editData) {
      setFormData({
        name: editData.name || "",
        code: editData.code || "",
        description: editData.description || "",
        established: editData.established ? new Date(editData.established).toISOString().split('T')[0] : "",
        headOfDepartment: {
          name: editData.headOfDepartment?.name || "",
          email: editData.headOfDepartment?.email || "",
          phone: editData.headOfDepartment?.phone || ""
        },
        contactInfo: {
          email: editData.contactInfo?.email || "",
          phone: editData.contactInfo?.phone || "",
          location: editData.contactInfo?.location || ""
        },
        status: editData.status || "Active"
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('headOfDepartment.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        headOfDepartment: {
          ...prev.headOfDepartment,
          [field]: value
        }
      }));
    } else if (name.startsWith('contactInfo.')) {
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
        await updateDepartment(editData._id, formData);
      } else {
        await createDepartment(formData);
      }
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error saving department:", error);
      alert(error.response?.data?.error || "Error saving department");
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
              Department Name *
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter department name"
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
              Department Code *
            </label>
            <input
              type="text"
              name="code"
              placeholder="e.g., CSE, ME, CE"
              value={formData.code}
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
              Established Date
            </label>
            <input
              type="date"
              name="established"
              value={formData.established}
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
            </select>
          </div>
        </div>
        <div style={{ marginTop: "1rem" }}>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Description
          </label>
          <textarea
            name="description"
            placeholder="Enter department description"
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

      {/* Head of Department */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Head of Department
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Name
            </label>
            <input
              type="text"
              name="headOfDepartment.name"
              placeholder="Enter HOD name"
              value={formData.headOfDepartment.name}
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
              Email
            </label>
            <input
              type="email"
              name="headOfDepartment.email"
              placeholder="Enter HOD email"
              value={formData.headOfDepartment.email}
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
              Phone
            </label>
            <input
              type="tel"
              name="headOfDepartment.phone"
              placeholder="Enter HOD phone"
              value={formData.headOfDepartment.phone}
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
      </div>

      {/* Contact Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Contact Information
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Department Email
            </label>
            <input
              type="email"
              name="contactInfo.email"
              placeholder="Enter department email"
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
              Department Phone
            </label>
            <input
              type="tel"
              name="contactInfo.phone"
              placeholder="Enter department phone"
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
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Location
            </label>
            <input
              type="text"
              name="contactInfo.location"
              placeholder="e.g., Block A, Floor 2"
              value={formData.contactInfo.location}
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
      </div>

      {/* Submit Buttons */}
      <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#2563eb",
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
          {loading ? "Saving..." : (editData ? "Update Department" : "Add Department")}
        </button>
        {showCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              background: "#fff",
              color: "#2563eb",
              border: "1px solid #2563eb",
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

export default DepartmentForm;