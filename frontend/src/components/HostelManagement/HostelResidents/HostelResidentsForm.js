import React, { useState, useEffect } from "react";
import { createHostelResident, updateHostelResident, fetchHostels, fetchStudents } from "../../../apis/hostelApi";

function HostelResidentsForm({ onSuccess, onCancel, showCancel, editData, selectedHostel }) {
  const [formData, setFormData] = useState({
    hostel: "",
    student: "",
    roomNumber: "",
    checkInDate: "",
    checkOutDate: "",
    status: "Active",
    emergencyContact: {
      name: "",
      phone: "",
      relationship: ""
    },
    specialRequirements: "",
    notes: ""
  });
  const [loading, setLoading] = useState(false);
  const [hostels, setHostels] = useState([]);
  const [students, setStudents] = useState([]);
  const [availableRooms, setAvailableRooms] = useState([]);

  useEffect(() => {
    loadHostels();
    loadStudents();
  }, []);

  useEffect(() => {
    // Pre-select hostel if provided
    if (selectedHostel) {
      setFormData(prev => ({
        ...prev,
        hostel: selectedHostel._id
      }));
      loadAvailableRooms(selectedHostel._id);
    }
  }, [selectedHostel]);

  useEffect(() => {
    if (formData.hostel) {
      loadAvailableRooms(formData.hostel);
    }
  }, [formData.hostel]);

  useEffect(() => {
    if (editData) {
      setFormData({
        hostel: editData.hostel?._id || editData.hostel || "",
        student: editData.student?._id || editData.student || "",
        roomNumber: editData.roomNumber || "",
        checkInDate: editData.checkInDate ? new Date(editData.checkInDate).toISOString().split('T')[0] : "",
        checkOutDate: editData.checkOutDate ? new Date(editData.checkOutDate).toISOString().split('T')[0] : "",
        status: editData.status || "Active",
        emergencyContact: {
          name: editData.emergencyContact?.name || "",
          phone: editData.emergencyContact?.phone || "",
          relationship: editData.emergencyContact?.relationship || ""
        },
        specialRequirements: editData.specialRequirements || "",
        notes: editData.notes || ""
      });
    }
  }, [editData]);

  const loadHostels = async () => {
    try {
      const response = await fetchHostels();
      setHostels(response.data || []);
    } catch (error) {
      console.error("Error loading hostels:", error);
    }
  };

  const loadStudents = async () => {
    try {
      const response = await fetchStudents();
      setStudents(response.data || []);
    } catch (error) {
      console.error("Error loading students:", error);
    }
  };

  const loadAvailableRooms = async (hostelId) => {
    try {
      const response = await fetch(`http://localhost:5173/api/rooms/${hostelId}`);
      const rooms = response.data || [];
      setAvailableRooms(rooms.filter(room => room.occupants.length < room.capacity));
    } catch (error) {
      console.error("Error loading rooms:", error);
      setAvailableRooms([]);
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
        await updateHostelResident(editData._id, formData);
      } else {
        await createHostelResident(formData);
      }
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error saving resident:", error);
      alert(error.response?.data?.error || "Error saving resident");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: "100%" }}>
      {/* Basic Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Resident Information
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Hostel *
            </label>
            <select
              name="hostel"
              value={formData.hostel}
              onChange={handleChange}
              required
              disabled={!!selectedHostel}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
                backgroundColor: selectedHostel ? "#f3f4f6" : "#fff",
              }}
            >
              <option value="">Select Hostel</option>
              {hostels.map(hostel => (
                <option key={hostel._id} value={hostel._id}>
                  {hostel.name} - {hostel.location}
                </option>
              ))}
            </select>
            {selectedHostel && (
              <div style={{ fontSize: "0.8rem", color: "#6b7280", marginTop: "4px" }}>
                Hostel pre-selected: {selectedHostel.name}
              </div>
            )}
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Student *
            </label>
            <select
              name="student"
              value={formData.student}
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
              <option value="">Select Student</option>
              {students.map(student => (
                <option key={student._id} value={student._id}>
                  {student.name} - {student.rollNumber}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Room Number *
            </label>
            <select
              name="roomNumber"
              value={formData.roomNumber}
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
              <option value="">Select Room</option>
              {availableRooms.map(room => (
                <option key={room._id} value={room.roomNumber}>
                  Room {room.roomNumber} ({room.type}, {room.capacity - room.occupants.length} spots left)
                </option>
              ))}
            </select>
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
              <option value="Temporary Leave">Temporary Leave</option>
              <option value="Graduated">Graduated</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Check-in Date *
            </label>
            <input
              type="date"
              name="checkInDate"
              value={formData.checkInDate}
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
              Check-out Date
            </label>
            <input
              type="date"
              name="checkOutDate"
              value={formData.checkOutDate}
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

      {/* Emergency Contact */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Emergency Contact
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Contact Name
            </label>
            <input
              type="text"
              name="emergencyContact.name"
              placeholder="Enter contact name"
              value={formData.emergencyContact.name}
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
              name="emergencyContact.phone"
              placeholder="Enter contact phone"
              value={formData.emergencyContact.phone}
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
              Relationship
            </label>
            <input
              type="text"
              name="emergencyContact.relationship"
              placeholder="e.g., Father, Mother, Guardian"
              value={formData.emergencyContact.relationship}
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

      {/* Additional Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Additional Information
        </h3>
        <div style={{ marginBottom: "1rem" }}>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Special Requirements
          </label>
          <textarea
            name="specialRequirements"
            placeholder="Any special requirements or accommodations needed"
            value={formData.specialRequirements}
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
        <div>
          <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
            Notes
          </label>
          <textarea
            name="notes"
            placeholder="Additional notes or comments"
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
          {loading ? "Saving..." : (editData ? "Update Resident" : "Add Resident")}
        </button>
      </div>
    </form>
  );
}

export default HostelResidentsForm; 