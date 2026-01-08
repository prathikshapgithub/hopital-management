import React, { useState, useEffect } from "react";
import { 
  createLectureSchedule, 
  updateLectureSchedule, 
  fetchDepartments, 
  fetchFaculty, 
  fetchRoomAllocations,
  getAvailableTimeSlots
} from "../../../apis/collegeApi";

function LectureScheduleForm({ schedule, onSuccess, onCancel, showCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    subjectCode: "",
    department: "",
    course: "",
    academicYear: "",
    semester: "",
    section: "",
    faculty: "",
    coFaculty: [],
    room: "",
    alternateRoom: "",
    day: "",
    startTime: "",
    endTime: "",
    period: "",
    weekType: "All Weeks",
    specificWeeks: [],
    classType: "Lecture",
    mode: "Offline",
    totalStudents: "",
    maxStudents: "",
    academicSession: "",
    term: "First Term",
    startDate: "",
    endDate: "",
    isActive: true,
    description: "",
    objectives: [],
    topics: [],
    materials: [],
    specialRequirements: "",
    notes: "",
    status: "Scheduled",
    attendanceRequired: true,
    isGraded: false
  });

  const [departments, setDepartments] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [availableTimeSlots, setAvailableTimeSlots] = useState([]);
  const [conflicts, setConflicts] = useState([]);

  useEffect(() => {
    loadInitialData();
    if (schedule) {
      setFormData({
        ...schedule,
        startDate: schedule.startDate ? new Date(schedule.startDate).toISOString().split('T')[0] : "",
        endDate: schedule.endDate ? new Date(schedule.endDate).toISOString().split('T')[0] : ""
      });
    }
  }, [schedule]);

  const loadInitialData = async () => {
    try {
      const [deptRes, facultyRes, roomRes] = await Promise.all([
        fetchDepartments(),
        fetchFaculty(),
        fetchRoomAllocations()
      ]);
      setDepartments(deptRes.data);
      setFaculty(facultyRes.data);
      setRooms(roomRes.data);
    } catch (error) {
      console.error("Error loading initial data:", error);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Check for conflicts when relevant fields change
    if (['day', 'startTime', 'endTime', 'faculty', 'room', 'department', 'course', 'academicYear', 'semester', 'section'].includes(field)) {
      checkConflicts();
    }
  };

  const handleArrayChange = (field, value, action) => {
    setFormData(prev => ({
      ...prev,
      [field]: action === 'add' 
        ? [...(prev[field] || []), value]
        : (prev[field] || []).filter(item => item !== value)
    }));
  };

  const checkConflicts = async () => {
    if (!formData.day || !formData.startTime || !formData.endTime) return;

    try {
      const params = {
        day: formData.day,
        startTime: formData.startTime,
        endTime: formData.endTime
      };

      if (formData.faculty) params.faculty = formData.faculty;
      if (formData.room) params.room = formData.room;
      if (formData.department) params.department = formData.department;
      if (formData.course) params.course = formData.course;
      if (formData.academicYear) params.academicYear = formData.academicYear;
      if (formData.semester) params.semester = formData.semester;
      if (formData.section) params.section = formData.section;

      const response = await getAvailableTimeSlots(params);
      setAvailableTimeSlots(response.data);
    } catch (error) {
      console.error("Error checking conflicts:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (schedule) {
        await updateLectureSchedule(schedule._id, formData);
      } else {
        await createLectureSchedule(formData);
      }
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error saving schedule:", error);
      if (error.response?.data?.conflicts) {
        setConflicts(error.response.data.conflicts);
      }
    } finally {
      setLoading(false);
    }
  };

  const academicYearOptions = ["1st Year", "2nd Year", "3rd Year", "4th Year", "5th Year"];
  const semesterOptions = ["1st Semester", "2nd Semester", "3rd Semester", "4th Semester", "5th Semester", "6th Semester", "7th Semester", "8th Semester"];
  const sectionOptions = ["A", "B", "C", "D", "E", "F"];
  const periodOptions = ["1st Period", "2nd Period", "3rd Period", "4th Period", "5th Period", "6th Period", "7th Period", "8th Period"];

  return (
    <form onSubmit={handleSubmit} style={{ width: "100%" }}>
      {/* Basic Information Section */}
      <div style={{ 
        background: "#f8fafc", 
        padding: "1rem", 
        borderRadius: 8, 
        marginBottom: "1rem",
        border: "1px solid #e2e8f0"
      }}>
        <h4 style={{ margin: "0 0 1rem 0", color: "#374151" }}>Basic Information</h4>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Title *</label>
            <input
              type="text"
              placeholder="Enter schedule title"
              value={formData.title}
              onChange={e => handleInputChange('title', e.target.value)}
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
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Subject *</label>
            <input
              type="text"
              placeholder="Enter subject name"
              value={formData.subject}
              onChange={e => handleInputChange('subject', e.target.value)}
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

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Subject Code *</label>
            <input
              type="text"
              placeholder="e.g., CS101, MAT201"
              value={formData.subjectCode}
              onChange={e => handleInputChange('subjectCode', e.target.value.toUpperCase())}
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
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Class Type *</label>
            <select
              value={formData.classType}
              onChange={e => handleInputChange('classType', e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            >
              <option value="Lecture">Lecture</option>
              <option value="Tutorial">Tutorial</option>
              <option value="Practical">Practical</option>
              <option value="Lab">Lab</option>
              <option value="Seminar">Seminar</option>
              <option value="Project">Project</option>
              <option value="Exam">Exam</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </div>

      {/* Academic Information Section */}
      <div style={{ 
        background: "#f0f9ff", 
        padding: "1rem", 
        borderRadius: 8, 
        marginBottom: "1rem",
        border: "1px solid #bae6fd"
      }}>
        <h4 style={{ margin: "0 0 1rem 0", color: "#374151" }}>Academic Information</h4>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Department *</label>
            <select
              value={formData.department}
              onChange={e => handleInputChange('department', e.target.value)}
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
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Course *</label>
            <input
              type="text"
              placeholder="e.g., B.Tech, M.Tech"
              value={formData.course}
              onChange={e => handleInputChange('course', e.target.value)}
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

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Academic Year *</label>
            <select
              value={formData.academicYear}
              onChange={e => handleInputChange('academicYear', e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            >
              <option value="">Select Year</option>
              {academicYearOptions.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Semester *</label>
            <select
              value={formData.semester}
              onChange={e => handleInputChange('semester', e.target.value)}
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
              {semesterOptions.map(sem => (
                <option key={sem} value={sem}>{sem}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Section *</label>
            <select
              value={formData.section}
              onChange={e => handleInputChange('section', e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            >
              <option value="">Select Section</option>
              {sectionOptions.map(sec => (
                <option key={sec} value={sec}>{sec}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Academic Session *</label>
            <input
              type="text"
              placeholder="e.g., 2024-25"
              value={formData.academicSession}
              onChange={e => handleInputChange('academicSession', e.target.value)}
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
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Term</label>
            <select
              value={formData.term}
              onChange={e => handleInputChange('term', e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            >
              <option value="First Term">First Term</option>
              <option value="Second Term">Second Term</option>
              <option value="Summer Term">Summer Term</option>
              <option value="Full Year">Full Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Faculty and Room Section */}
      <div style={{ 
        background: "#fef3c7", 
        padding: "1rem", 
        borderRadius: 8, 
        marginBottom: "1rem",
        border: "1px solid #fbbf24"
      }}>
        <h4 style={{ margin: "0 0 1rem 0", color: "#374151" }}>Faculty & Room Assignment</h4>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Primary Faculty *</label>
            <select
              value={formData.faculty}
              onChange={e => handleInputChange('faculty', e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            >
              <option value="">Select Faculty</option>
              {faculty.map(f => (
                <option key={f._id} value={f._id}>
                  {f.name} - {f.designation}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Room *</label>
            <select
              value={formData.room}
              onChange={e => handleInputChange('room', e.target.value)}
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
              {rooms.map(room => (
                <option key={room._id} value={room._id}>
                  {room.roomName} ({room.roomNumber}) - {room.capacity} seats
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Alternate Room</label>
            <select
              value={formData.alternateRoom}
              onChange={e => handleInputChange('alternateRoom', e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            >
              <option value="">Select Alternate Room</option>
              {rooms.map(room => (
                <option key={room._id} value={room._id}>
                  {room.roomName} ({room.roomNumber})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Teaching Mode</label>
            <select
              value={formData.mode}
              onChange={e => handleInputChange('mode', e.target.value)}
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
        </div>
      </div>

      {/* Schedule Information Section */}
      <div style={{ 
        background: "#fdf2f8", 
        padding: "1rem", 
        borderRadius: 8, 
        marginBottom: "1rem",
        border: "1px solid #fbcfe8"
      }}>
        <h4 style={{ margin: "0 0 1rem 0", color: "#374151" }}>Schedule Information</h4>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Day *</label>
            <select
              value={formData.day}
              onChange={e => handleInputChange('day', e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            >
              <option value="">Select Day</option>
              <option value="Monday">Monday</option>
              <option value="Tuesday">Tuesday</option>
              <option value="Wednesday">Wednesday</option>
              <option value="Thursday">Thursday</option>
              <option value="Friday">Friday</option>
              <option value="Saturday">Saturday</option>
              <option value="Sunday">Sunday</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Start Time *</label>
            <input
              type="time"
              value={formData.startTime}
              onChange={e => handleInputChange('startTime', e.target.value)}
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
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>End Time *</label>
            <input
              type="time"
              value={formData.endTime}
              onChange={e => handleInputChange('endTime', e.target.value)}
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

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Period</label>
            <select
              value={formData.period}
              onChange={e => handleInputChange('period', e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            >
              <option value="">Select Period</option>
              {periodOptions.map(period => (
                <option key={period} value={period}>{period}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Week Type</label>
            <select
              value={formData.weekType}
              onChange={e => handleInputChange('weekType', e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            >
              <option value="All Weeks">All Weeks</option>
              <option value="Odd Weeks">Odd Weeks</option>
              <option value="Even Weeks">Even Weeks</option>
              <option value="Specific Weeks">Specific Weeks</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Duration</label>
            <input
              type="text"
              value={formData.startTime && formData.endTime ? 
                `${Math.round((new Date(`2000-01-01T${formData.endTime}:00`) - new Date(`2000-01-01T${formData.startTime}:00`)) / (1000 * 60))} minutes` : 
                "Calculate automatically"
              }
              disabled
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
                background: "#f3f4f6"
              }}
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Start Date *</label>
            <input
              type="date"
              value={formData.startDate}
              onChange={e => handleInputChange('startDate', e.target.value)}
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
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>End Date *</label>
            <input
              type="date"
              value={formData.endDate}
              onChange={e => handleInputChange('endDate', e.target.value)}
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

      {/* Student Information Section */}
      <div style={{ 
        background: "#f0fdf4", 
        padding: "1rem", 
        borderRadius: 8, 
        marginBottom: "1rem",
        border: "1px solid #bbf7d0"
      }}>
        <h4 style={{ margin: "0 0 1rem 0", color: "#374151" }}>Student Information</h4>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Total Students *</label>
            <input
              type="number"
              placeholder="Number of students"
              value={formData.totalStudents}
              onChange={e => handleInputChange('totalStudents', e.target.value)}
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
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Max Students</label>
            <input
              type="number"
              placeholder="Maximum capacity"
              value={formData.maxStudents}
              onChange={e => handleInputChange('maxStudents', e.target.value)}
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

        <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input
              type="checkbox"
              checked={formData.attendanceRequired}
              onChange={e => handleInputChange('attendanceRequired', e.target.checked)}
            />
            Attendance Required
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input
              type="checkbox"
              checked={formData.isGraded}
              onChange={e => handleInputChange('isGraded', e.target.checked)}
            />
            Graded Activity
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={e => handleInputChange('isActive', e.target.checked)}
            />
            Active Schedule
          </label>
        </div>
      </div>

      {/* Additional Information Section */}
      <div style={{ 
        background: "#f8fafc", 
        padding: "1rem", 
        borderRadius: 8, 
        marginBottom: "1rem",
        border: "1px solid #e2e8f0"
      }}>
        <h4 style={{ margin: "0 0 1rem 0", color: "#374151" }}>Additional Information</h4>
        
        <div style={{ marginBottom: "1rem" }}>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Description</label>
          <textarea
            placeholder="Enter schedule description"
            value={formData.description}
            onChange={e => handleInputChange('description', e.target.value)}
            rows={3}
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

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Special Requirements</label>
            <textarea
              placeholder="Special equipment, software, etc."
              value={formData.specialRequirements}
              onChange={e => handleInputChange('specialRequirements', e.target.value)}
              rows={2}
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
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Notes</label>
            <textarea
              placeholder="Additional notes"
              value={formData.notes}
              onChange={e => handleInputChange('notes', e.target.value)}
              rows={2}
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

      {/* Conflict Display */}
      {conflicts.length > 0 && (
        <div style={{ 
          background: "#fef2f2", 
          padding: "1rem", 
          borderRadius: 8, 
          marginBottom: "1rem",
          border: "1px solid #fecaca"
        }}>
          <h4 style={{ margin: "0 0 1rem 0", color: "#dc2626" }}>⚠️ Schedule Conflicts Detected</h4>
          {conflicts.map((conflict, index) => (
            <div key={index} style={{ 
              background: "#fff", 
              padding: "0.5rem", 
              borderRadius: 4, 
              marginBottom: "0.5rem",
              border: "1px solid #fecaca"
            }}>
              <strong>{conflict.type}:</strong> {conflict.message}
            </div>
          ))}
        </div>
      )}

      <div style={{ display: "flex", gap: "0.5rem" }}>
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
          {loading ? "Saving..." : (schedule ? "Update Schedule" : "Create Schedule")}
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

export default LectureScheduleForm; 