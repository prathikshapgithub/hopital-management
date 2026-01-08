import React, { useState, useEffect } from "react";
import { createFaculty, updateFaculty, fetchDepartments } from "../../../apis/collegeApi";

function FacultyForm({ onSuccess, onCancel, showCancel, editData }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    qualification: "",
    specialization: "",
    joiningDate: "",
    experience: "",
    salary: "",
    status: "Active",
    address: "",
    emergencyContact: {
      name: "",
      phone: "",
      relationship: ""
    }
  });
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDepartmentsData();
    if (editData) {
      setFormData({
        name: editData.name || "",
        email: editData.email || "",
        phone: editData.phone || "",
        department: editData.department?._id || editData.department || "",
        designation: editData.designation || "",
        qualification: editData.qualification || "",
        specialization: editData.specialization || "",
        joiningDate: editData.joiningDate ? new Date(editData.joiningDate).toISOString().split('T')[0] : "",
        experience: editData.experience || "",
        salary: editData.salary || "",
        status: editData.status || "Active",
        address: editData.address || "",
        emergencyContact: {
          name: editData.emergencyContact?.name || "",
          phone: editData.emergencyContact?.phone || "",
          relationship: editData.emergencyContact?.relationship || ""
        }
      });
    }
  }, [editData]);

  const fetchDepartmentsData = async () => {
    try {
      const response = await fetchDepartments();
      setDepartments(response.data);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('emergencyContact.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        emergencyContact: {
          ...prev.emergencyContact,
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
        await updateFaculty(editData._id, formData);
      } else {
        await createFaculty(formData);
      }
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error saving faculty:", error);
      alert(error.response?.data?.error || "Error saving faculty");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: "100%" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
        {/* Name */}
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter full name"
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

        {/* Email */}
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Email *
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={formData.email}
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

        {/* Phone */}
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            value={formData.phone}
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

        {/* Department */}
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Department *
          </label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
            }}
          >
            <option value="">Select Department</option>
            {departments.map(dept => (
              <option key={dept._id} value={dept._id}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>

        {/* Designation */}
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Designation *
          </label>
          <select
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
            }}
          >
            <option value="">Select Designation</option>
            <option value="Professor">Professor</option>
            <option value="Associate Professor">Associate Professor</option>
            <option value="Assistant Professor">Assistant Professor</option>
            <option value="Lecturer">Lecturer</option>
            <option value="Adjunct Faculty">Adjunct Faculty</option>
          </select>
        </div>

        {/* Qualification */}
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Qualification *
          </label>
          <input
            type="text"
            name="qualification"
            placeholder="e.g., Ph.D., M.Tech, etc."
            value={formData.qualification}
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

        {/* Specialization */}
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Specialization *
          </label>
          <input
            type="text"
            name="specialization"
            placeholder="e.g., Computer Science, Mathematics"
            value={formData.specialization}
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

        {/* Joining Date */}
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Joining Date *
          </label>
          <input
            type="date"
            name="joiningDate"
            value={formData.joiningDate}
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

        {/* Experience */}
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Years of Experience *
          </label>
          <input
            type="number"
            name="experience"
            placeholder="Enter years of experience"
            value={formData.experience}
            onChange={handleChange}
            min="0"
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

        {/* Salary */}
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Salary *
          </label>
          <input
            type="number"
            name="salary"
            placeholder="Enter salary amount"
            value={formData.salary}
            onChange={handleChange}
            min="0"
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

        {/* Status */}
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Status *
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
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
            <option value="On Leave">On Leave</option>
          </select>
        </div>
      </div>

      {/* Address */}
      <div style={{ marginBottom: "1rem" }}>
        <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
          Address *
        </label>
        <textarea
          name="address"
          placeholder="Enter complete address"
          value={formData.address}
          onChange={handleChange}
          required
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

      {/* Emergency Contact */}
      <div style={{ marginBottom: "1rem" }}>
        <div style={{ fontWeight: 600, fontSize: "1.1rem", marginBottom: "1rem", color: "#374151" }}>
          Emergency Contact
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Contact Name *
            </label>
            <input
              type="text"
              name="emergencyContact.name"
              placeholder="Enter contact name"
              value={formData.emergencyContact.name}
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
              Contact Phone *
            </label>
            <input
              type="tel"
              name="emergencyContact.phone"
              placeholder="Enter contact phone"
              value={formData.emergencyContact.phone}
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
              Relationship *
            </label>
            <input
              type="text"
              name="emergencyContact.relationship"
              placeholder="e.g., Spouse, Parent"
              value={formData.emergencyContact.relationship}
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
          {loading ? "Saving..." : (editData ? "Update Faculty" : "Add Faculty")}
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

export default FacultyForm; 