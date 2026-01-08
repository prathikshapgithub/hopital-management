import React, { useState, useEffect } from "react";
import { fetchDepartments, enrollStudent, updateEnrollment } from "../../../apis/collegeApi";

function EnrollmentForm({ onSuccess, onCancel, showCancel, editData }) {
  const [formData, setFormData] = useState({
    studentName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    department: "",
    course: "",
    academicYear: "",
    studentId: "",
    address: {
      street: "",
      city: "",
      state: "",
      pincode: "",
      country: "India"
    },
    guardian: {
      name: "",
      relationship: "",
      phone: "",
      email: "",
      occupation: ""
    },
    feeStructure: {
      totalAmount: "",
      paidAmount: "0"
    },
    previousInstitution: "",
    achievements: "",
    notes: ""
  });
  
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchDepartmentsData();
    if (editData) {
      setFormData({
        studentName: editData.studentName || "",
        email: editData.email || "",
        phone: editData.phone || "",
        dateOfBirth: editData.dateOfBirth ? new Date(editData.dateOfBirth).toISOString().split('T')[0] : "",
        gender: editData.gender || "",
        department: editData.department?._id || editData.department || "",
        course: editData.course || "",
        academicYear: editData.academicYear || "",
        studentId: editData.studentId || "",
        address: {
          street: editData.address?.street || "",
          city: editData.address?.city || "",
          state: editData.address?.state || "",
          pincode: editData.address?.pincode || "",
          country: editData.address?.country || "India"
        },
        guardian: {
          name: editData.guardian?.name || "",
          relationship: editData.guardian?.relationship || "",
          phone: editData.guardian?.phone || "",
          email: editData.guardian?.email || "",
          occupation: editData.guardian?.occupation || ""
        },
        feeStructure: {
          totalAmount: editData.feeStructure?.totalAmount || "",
          paidAmount: editData.feeStructure?.paidAmount || "0"
        },
        previousInstitution: editData.previousInstitution || "",
        achievements: editData.achievements || "",
        notes: editData.notes || ""
      });
    }
  }, [editData]);

  const fetchDepartmentsData = async () => {
    try {
      setLoading(true);
      const response = await fetchDepartments();
      setDepartments(response.data);
    } catch (error) {
      console.error("Error fetching departments:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('address.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        address: {
          ...prev.address,
          [field]: value
        }
      }));
    } else if (name.startsWith('guardian.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        guardian: {
          ...prev.guardian,
          [field]: value
        }
      }));
    } else if (name.startsWith('feeStructure.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        feeStructure: {
          ...prev.feeStructure,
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
    setIsSubmitting(true);
    try {
      if (editData) {
        await updateEnrollment(editData._id, formData);
      } else {
        await enrollStudent(formData);
      }
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error saving enrollment:", error);
      alert(error.response?.data?.error || "Error saving enrollment");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: "100%" }}>
      {/* Basic Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#2563eb" }}>
          Basic Information
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Full Name *
            </label>
            <input
              type="text"
              name="studentName"
              placeholder="Enter full name"
              value={formData.studentName}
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
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Date of Birth *
            </label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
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
              Gender *
            </label>
            <select
              name="gender"
              value={formData.gender}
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
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Student ID *
            </label>
            <input
              type="text"
              name="studentId"
              placeholder="Enter student ID"
              value={formData.studentId}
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

      {/* Academic Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#2563eb" }}>
          Academic Information
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Department *
            </label>
            {loading ? (
              <div style={{ padding: "0.7rem 1rem", color: "#888" }}>Loading...</div>
            ) : (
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
                {departments.map((dept) => (
                  <option key={dept._id} value={dept._id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            )}
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Course *
            </label>
            <input
              type="text"
              name="course"
              placeholder="e.g., B.Tech Computer Science"
              value={formData.course}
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
              Academic Year *
            </label>
            <input
              type="text"
              name="academicYear"
              placeholder="e.g., 2024-2025"
              value={formData.academicYear}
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
              Previous Institution
            </label>
            <input
              type="text"
              name="previousInstitution"
              placeholder="Previous school/college"
              value={formData.previousInstitution}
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

      {/* Address Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#2563eb" }}>
          Address Information
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Street Address *
            </label>
            <input
              type="text"
              name="address.street"
              placeholder="Enter street address"
              value={formData.address.street}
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
              City *
            </label>
            <input
              type="text"
              name="address.city"
              placeholder="Enter city"
              value={formData.address.city}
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
              State *
            </label>
            <input
              type="text"
              name="address.state"
              placeholder="Enter state"
              value={formData.address.state}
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
              Pincode *
            </label>
            <input
              type="text"
              name="address.pincode"
              placeholder="Enter pincode"
              value={formData.address.pincode}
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

      {/* Guardian Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#2563eb" }}>
          Guardian Information
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Guardian Name *
            </label>
            <input
              type="text"
              name="guardian.name"
              placeholder="Enter guardian name"
              value={formData.guardian.name}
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
              name="guardian.relationship"
              placeholder="e.g., Father, Mother, Guardian"
              value={formData.guardian.relationship}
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
              Guardian Phone *
            </label>
            <input
              type="tel"
              name="guardian.phone"
              placeholder="Enter guardian phone"
              value={formData.guardian.phone}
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
              Guardian Email
            </label>
            <input
              type="email"
              name="guardian.email"
              placeholder="Enter guardian email"
              value={formData.guardian.email}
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
              Guardian Occupation
            </label>
            <input
              type="text"
              name="guardian.occupation"
              placeholder="Enter occupation"
              value={formData.guardian.occupation}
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

      {/* Fee Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#2563eb" }}>
          Fee Information
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Total Fee Amount *
            </label>
            <input
              type="number"
              name="feeStructure.totalAmount"
              placeholder="Enter total fee amount"
              value={formData.feeStructure.totalAmount}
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
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Initial Payment
            </label>
            <input
              type="number"
              name="feeStructure.paidAmount"
              placeholder="Enter initial payment"
              value={formData.feeStructure.paidAmount}
              onChange={handleChange}
              min="0"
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

      {/* Additional Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#2563eb" }}>
          Additional Information
        </h3>
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Achievements/Awards
          </label>
          <textarea
            name="achievements"
            placeholder="Enter any achievements or awards"
            value={formData.achievements}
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
        <div style={{ marginTop: "1rem" }}>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Notes
          </label>
          <textarea
            name="notes"
            placeholder="Any additional notes"
            value={formData.notes}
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

      {/* Submit Buttons */}
      <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
        <button
          type="submit"
          disabled={isSubmitting}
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
          {isSubmitting ? "Saving..." : (editData ? "Update Student" : "Enroll Student")}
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

export default EnrollmentForm;