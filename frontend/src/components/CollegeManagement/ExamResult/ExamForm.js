import React, { useState, useEffect } from "react";
import { createExam, updateExam, fetchDepartments } from "../../../apis/collegeApi";
import { FaPlus, FaTrash } from "react-icons/fa";

function ExamForm({ onSuccess, onCancel, showCancel, editData }) {
  const [formData, setFormData] = useState({
    examName: "",
    examCode: "",
    department: "",
    course: "",
    academicYear: "",
    semester: "",
    examType: "",
    subject: "",
    totalMarks: "",
    passingMarks: "",
    examDate: "",
    startTime: "",
    endTime: "",
    duration: "",
    venue: {
      roomNumber: "",
      building: "",
      floor: "",
      capacity: ""
    },
    instructions: "",
    allowedMaterials: [],
    prohibitedItems: [],
    examMode: "Offline",
    examCoordinator: {
      name: "",
      email: "",
      phone: ""
    },
    invigilators: [],
    notes: ""
  });
  const [loading, setLoading] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [newMaterial, setNewMaterial] = useState("");
  const [newProhibitedItem, setNewProhibitedItem] = useState("");
  const [newInvigilator, setNewInvigilator] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadDepartments();
    if (editData) {
      setFormData({
        examName: editData.examName || "",
        examCode: editData.examCode || "",
        department: editData.department?._id || editData.department || "",
        course: editData.course || "",
        academicYear: editData.academicYear || "",
        semester: editData.semester || "",
        examType: editData.examType || "",
        subject: editData.subject || "",
        totalMarks: editData.totalMarks || "",
        passingMarks: editData.passingMarks || "",
        examDate: editData.examDate ? new Date(editData.examDate).toISOString().split('T')[0] : "",
        startTime: editData.startTime || "",
        endTime: editData.endTime || "",
        duration: editData.duration || "",
        venue: {
          roomNumber: editData.venue?.roomNumber || "",
          building: editData.venue?.building || "",
          floor: editData.venue?.floor || "",
          capacity: editData.venue?.capacity || ""
        },
        instructions: editData.instructions || "",
        allowedMaterials: editData.allowedMaterials || [],
        prohibitedItems: editData.prohibitedItems || [],
        examMode: editData.examMode || "Offline",
        examCoordinator: {
          name: editData.examCoordinator?.name || "",
          email: editData.examCoordinator?.email || "",
          phone: editData.examCoordinator?.phone || ""
        },
        invigilators: editData.invigilators || [],
        notes: editData.notes || ""
      });
    }
  }, [editData]);

  // Validate marks when form data changes
  useEffect(() => {
    if (formData.totalMarks && formData.passingMarks) {
      validateMarks();
    }
  }, [formData.totalMarks, formData.passingMarks]);

  const loadDepartments = async () => {
    try {
      const response = await fetchDepartments();
      setDepartments(response.data);
    } catch (error) {
      console.error("Error loading departments:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
    
    if (name.startsWith('venue.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        venue: {
          ...prev.venue,
          [field]: value
        }
      }));
    } else if (name.startsWith('examCoordinator.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        examCoordinator: {
          ...prev.examCoordinator,
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Validate marks in real-time
    if (name === 'totalMarks' || name === 'passingMarks') {
      validateMarks();
    }
  };

  const validateMarks = () => {
    const total = Number(formData.totalMarks);
    const passing = Number(formData.passingMarks);
    
    if (formData.totalMarks && formData.passingMarks) {
      if (isNaN(total) || isNaN(passing)) {
        setErrors(prev => ({ ...prev, marks: "Marks must be valid numbers" }));
      } else if (passing > total) {
        setErrors(prev => ({ ...prev, marks: "Passing marks cannot be greater than total marks" }));
      } else if (passing < 0 || total < 0) {
        setErrors(prev => ({ ...prev, marks: "Marks cannot be negative" }));
      } else {
        setErrors(prev => ({ ...prev, marks: "" }));
      }
    }
  };

  const addMaterial = () => {
    if (newMaterial.trim()) {
      setFormData(prev => ({
        ...prev,
        allowedMaterials: [...prev.allowedMaterials, newMaterial.trim()]
      }));
      setNewMaterial("");
    }
  };

  const removeMaterial = (index) => {
    setFormData(prev => ({
      ...prev,
      allowedMaterials: prev.allowedMaterials.filter((_, i) => i !== index)
    }));
  };

  const addProhibitedItem = () => {
    if (newProhibitedItem.trim()) {
      setFormData(prev => ({
        ...prev,
        prohibitedItems: [...prev.prohibitedItems, newProhibitedItem.trim()]
      }));
      setNewProhibitedItem("");
    }
  };

  const removeProhibitedItem = (index) => {
    setFormData(prev => ({
      ...prev,
      prohibitedItems: prev.prohibitedItems.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate marks before submission
    validateMarks();
    if (errors.marks) {
      return; // Don't submit if there are validation errors
    }
    
    setLoading(true);
    try {
      if (editData) {
        await updateExam(editData._id, formData);
      } else {
        await createExam(formData);
      }
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error saving exam:", error);
      alert(error.response?.data?.error || "Error saving exam");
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
              Exam Name *
            </label>
            <input
              type="text"
              name="examName"
              placeholder="Enter exam name"
              value={formData.examName}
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
              Exam Code *
            </label>
            <input
              type="text"
              name="examCode"
              placeholder="e.g., CSE101-MID-2024"
              value={formData.examCode}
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
                  {dept.name} ({dept.code})
                </option>
              ))}
            </select>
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
        </div>
      </div>

      {/* Academic Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Academic Information
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Academic Year *
            </label>
            <input
              type="text"
              name="academicYear"
              placeholder="e.g., 2024-25"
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
              Semester *
            </label>
            <select
              name="semester"
              value={formData.semester}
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
              <option value="">Select Semester</option>
              <option value="1st Semester">1st Semester</option>
              <option value="2nd Semester">2nd Semester</option>
              <option value="3rd Semester">3rd Semester</option>
              <option value="4th Semester">4th Semester</option>
              <option value="5th Semester">5th Semester</option>
              <option value="6th Semester">6th Semester</option>
              <option value="7th Semester">7th Semester</option>
              <option value="8th Semester">8th Semester</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Exam Type *
            </label>
            <select
              name="examType"
              value={formData.examType}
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
              <option value="">Select Exam Type</option>
              <option value="Mid Semester">Mid Semester</option>
              <option value="End Semester">End Semester</option>
              <option value="Unit Test">Unit Test</option>
              <option value="Project">Project</option>
              <option value="Assignment">Assignment</option>
              <option value="Practical">Practical</option>
              <option value="Viva">Viva</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Subject *
            </label>
            <input
              type="text"
              name="subject"
              placeholder="e.g., Data Structures"
              value={formData.subject}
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
              Total Marks *
            </label>
            <input
              type="number"
              name="totalMarks"
              placeholder="e.g., 100"
              value={formData.totalMarks}
              onChange={handleChange}
              required
              min="1"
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
              Passing Marks *
            </label>
            <input
              type="number"
              name="passingMarks"
              placeholder="e.g., 40"
              value={formData.passingMarks}
              onChange={handleChange}
              required
              min="1"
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
        {errors.marks && (
          <div style={{ 
            color: "#dc2626", 
            fontSize: "0.9rem", 
            marginTop: "0.5rem",
            padding: "0.5rem",
            background: "#fef2f2",
            borderRadius: "4px",
            border: "1px solid #fecaca"
          }}>
            {errors.marks}
          </div>
        )}
      </div>

      {/* Schedule Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Schedule Information
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Exam Date *
            </label>
            <input
              type="date"
              name="examDate"
              value={formData.examDate}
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
              Start Time *
            </label>
            <input
              type="time"
              name="startTime"
              value={formData.startTime}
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
              End Time *
            </label>
            <input
              type="time"
              name="endTime"
              value={formData.endTime}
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
              Duration (minutes) *
            </label>
            <input
              type="number"
              name="duration"
              placeholder="e.g., 180"
              value={formData.duration}
              onChange={handleChange}
              required
              min="1"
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

      {/* Venue Information */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Venue Information
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Room Number *
            </label>
            <input
              type="text"
              name="venue.roomNumber"
              placeholder="e.g., A101"
              value={formData.venue.roomNumber}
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
              Building *
            </label>
            <input
              type="text"
              name="venue.building"
              placeholder="e.g., Block A"
              value={formData.venue.building}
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
              Floor
            </label>
            <input
              type="text"
              name="venue.floor"
              placeholder="e.g., 1st Floor"
              value={formData.venue.floor}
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
              Capacity
            </label>
            <input
              type="number"
              name="venue.capacity"
              placeholder="e.g., 60"
              value={formData.venue.capacity}
              onChange={handleChange}
              min="1"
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

      {/* Exam Coordinator */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Exam Coordinator
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Name *
            </label>
            <input
              type="text"
              name="examCoordinator.name"
              placeholder="Enter coordinator name"
              value={formData.examCoordinator.name}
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
              name="examCoordinator.email"
              placeholder="Enter coordinator email"
              value={formData.examCoordinator.email}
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
              Phone
            </label>
            <input
              type="tel"
              name="examCoordinator.phone"
              placeholder="Enter coordinator phone"
              value={formData.examCoordinator.phone}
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
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Exam Mode
            </label>
            <select
              name="examMode"
              value={formData.examMode}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            >
              <option value="Offline">Offline</option>
              <option value="Online">Online</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
              Instructions
            </label>
            <textarea
              name="instructions"
              placeholder="Enter exam instructions"
              value={formData.instructions}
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
      </div>

      {/* Allowed Materials */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Allowed Materials
        </h3>
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
          <input
            type="text"
            placeholder="e.g., Calculator, Formula sheet"
            value={newMaterial}
            onChange={(e) => setNewMaterial(e.target.value)}
            style={{
              flex: 1,
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
            }}
          />
          <button
            type="button"
            onClick={addMaterial}
            style={{
              background: "#22c55e",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              padding: "0.7rem 1rem",
              cursor: "pointer",
            }}
          >
            <FaPlus />
          </button>
        </div>
        {formData.allowedMaterials.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {formData.allowedMaterials.map((material, index) => (
              <span
                key={index}
                style={{
                  background: "#e0f2fe",
                  color: "#0c4a6e",
                  padding: "0.3rem 0.7rem",
                  borderRadius: "15px",
                  fontSize: "0.9rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                {material}
                <button
                  type="button"
                  onClick={() => removeMaterial(index)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#ef4444",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                  }}
                >
                  <FaTrash />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Prohibited Items */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontWeight: 600, fontSize: "1.2rem", marginBottom: "1rem", color: "#374151" }}>
          Prohibited Items
        </h3>
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
          <input
            type="text"
            placeholder="e.g., Mobile phones, Smart watches"
            value={newProhibitedItem}
            onChange={(e) => setNewProhibitedItem(e.target.value)}
            style={{
              flex: 1,
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
            }}
          />
          <button
            type="button"
            onClick={addProhibitedItem}
            style={{
              background: "#22c55e",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              padding: "0.7rem 1rem",
              cursor: "pointer",
            }}
          >
            <FaPlus />
          </button>
        </div>
        {formData.prohibitedItems.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {formData.prohibitedItems.map((item, index) => (
              <span
                key={index}
                style={{
                  background: "#fef2f2",
                  color: "#991b1b",
                  padding: "0.3rem 0.7rem",
                  borderRadius: "15px",
                  fontSize: "0.9rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                {item}
                <button
                  type="button"
                  onClick={() => removeProhibitedItem(index)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#ef4444",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                  }}
                >
                  <FaTrash />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Notes */}
      <div style={{ marginBottom: "2rem" }}>
        <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
          Additional Notes
        </label>
        <textarea
          name="notes"
          placeholder="Enter any additional notes or special instructions"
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

      {/* Submit Buttons */}
      <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#ea580c",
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
          {loading ? "Saving..." : (editData ? "Update Exam" : "Schedule Exam")}
        </button>
        {showCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              background: "#fff",
              color: "#ea580c",
              border: "1px solid #ea580c",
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

export default ExamForm;