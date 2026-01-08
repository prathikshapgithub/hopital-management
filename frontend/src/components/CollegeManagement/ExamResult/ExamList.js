import React, { useEffect, useState } from "react";
import { fetchExams, deleteExam } from "../../../apis/collegeApi";
import { FaEdit, FaTrash, FaCalendarAlt, FaClock, FaMapMarkerAlt, FaUser, FaBuilding, FaGraduationCap, FaBook, FaInfoCircle } from "react-icons/fa";

const examTypeColors = {
  "Mid Semester": "#a78bfa",
  "End Semester": "#fbbf24",
  "Unit Test": "#4ade80",
  "Project": "#f97316",
  "Assignment": "#06b6d4",
  "Practical": "#8b5cf6",
  "Viva": "#ec4899",
  "Other": "#6b7280"
};

const statusColors = {
  "Scheduled": "#dbeafe",
  "In Progress": "#fef3c7",
  "Completed": "#dcfce7",
  "Cancelled": "#fee2e2",
  "Postponed": "#f3e8ff"
};

const statusTextColors = {
  "Scheduled": "#1e40af",
  "In Progress": "#d97706",
  "Completed": "#166534",
  "Cancelled": "#991b1b",
  "Postponed": "#7c3aed"
};

function ExamList({ onEdit }) {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const loadExams = () => {
    setLoading(true);
    fetchExams()
      .then(res => {
        setExams(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setExams([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadExams();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this exam?")) {
      return;
    }
    
    setDeleteLoading(id);
    try {
      await deleteExam(id);
      loadExams();
    } catch (error) {
      console.error("Error deleting exam:", error);
      alert(error.response?.data?.error || "Failed to delete exam");
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleEdit = (exam) => {
    if (onEdit) {
      onEdit(exam);
    }
  };

  // Filter exams based on search term and filters
  const filteredExams = exams.filter(exam => {
    const matchesSearch = 
      exam.examName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.examCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (exam.department?.name && exam.department.name.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = filterType === "all" || exam.examType === filterType;
    const matchesStatus = filterStatus === "all" || exam.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatTime = (timeString) => {
    return timeString;
  };

  const getExamStatus = (exam) => {
    const now = new Date();
    const examDate = new Date(exam.examDate);
    
    if (exam.status === 'Cancelled' || exam.status === 'Postponed') {
      return exam.status;
    }
    
    if (now < examDate) {
      return 'Scheduled';
    } else if (now >= examDate && now <= new Date(examDate.getTime() + exam.duration * 60000)) {
      return 'In Progress';
    } else {
      return 'Completed';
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
      {/* Header and Filters */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <div style={{ fontWeight: 700, fontSize: "1.3rem" }}>
            Scheduled Exams
            <span style={{ color: "#6b7280", fontWeight: 400, fontSize: "1rem", marginLeft: 8 }}>
              Total: {exams.length} examinations
            </span>
          </div>
          <input
            type="text"
            placeholder="Search exams by name, code, subject, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: "0.6rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
              width: 300,
            }}
          />
        </div>
        
        {/* Filter Controls */}
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            style={{
              padding: "0.5rem 0.8rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "0.9rem",
            }}
          >
            <option value="all">All Types</option>
            <option value="Mid Semester">Mid Semester</option>
            <option value="End Semester">End Semester</option>
            <option value="Unit Test">Unit Test</option>
            <option value="Project">Project</option>
            <option value="Assignment">Assignment</option>
            <option value="Practical">Practical</option>
            <option value="Viva">Viva</option>
            <option value="Other">Other</option>
          </select>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={{
              padding: "0.5rem 0.8rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "0.9rem",
            }}
          >
            <option value="all">All Status</option>
            <option value="Scheduled">Scheduled</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Postponed">Postponed</option>
          </select>
        </div>
      </div>

      {/* Exam Cards */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
          Loading exams...
        </div>
      ) : filteredExams.length === 0 ? (
        <div style={{ color: "#888", textAlign: "center", padding: "2rem" }}>
          {searchTerm || filterType !== "all" || filterStatus !== "all" 
            ? "No exams match your search criteria" 
            : "No exams found. Add one to get started."}
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {filteredExams.map(exam => {
            const currentStatus = getExamStatus(exam);
            return (
              <div
                key={exam._id}
                style={{
                  background: "#f9fafb",
                  border: "1px solid #e5e7eb",
                  borderRadius: 10,
                  padding: "1.2rem",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
                  position: "relative",
                }}
              >
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: "1.1rem", color: "#1f2937", marginBottom: "0.3rem" }}>
                      {exam.examName}
                    </div>
                    <div style={{ fontSize: "0.9rem", color: "#6b7280", marginBottom: "0.3rem" }}>
                      Code: {exam.examCode}
                    </div>
                    <div style={{ fontSize: "0.9rem", color: "#6b7280" }}>
                      {exam.department?.name} • {exam.course}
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
                      title="Edit Exam"
                      onClick={() => handleEdit(exam)}
                    >
                      <FaEdit color="#ea580c" />
                    </button>
                    <button
                      style={{
                        background: "#fff",
                        border: "1px solid #d1d5db",
                        borderRadius: 5,
                        padding: "0.3rem 0.5rem",
                        cursor: "pointer",
                      }}
                      title="Delete Exam"
                      onClick={() => handleDelete(exam._id)}
                      disabled={deleteLoading === exam._id}
                    >
                      {deleteLoading === exam._id ? (
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      ) : (
                        <FaTrash color="#ef4444" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Status and Type Badges */}
                <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" }}>
                  <span
                    style={{
                      background: examTypeColors[exam.examType] || "#e5e7eb",
                      color: "#fff",
                      padding: "0.2rem 0.6rem",
                      borderRadius: "12px",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                    }}
                  >
                    {exam.examType}
                  </span>
                  <span
                    style={{
                      background: statusColors[currentStatus] || "#e5e7eb",
                      color: statusTextColors[currentStatus] || "#374151",
                      padding: "0.2rem 0.6rem",
                      borderRadius: "12px",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                    }}
                  >
                    {currentStatus}
                  </span>
                  <span
                    style={{
                      background: "#f3f4f6",
                      color: "#374151",
                      padding: "0.2rem 0.6rem",
                      borderRadius: "12px",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                    }}
                  >
                    {exam.examMode}
                  </span>
                </div>

                {/* Academic Info */}
                <div style={{ marginBottom: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                    <FaBook style={{ color: "#6b7280", fontSize: "0.9rem" }} />
                    <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>{exam.subject}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                    <FaGraduationCap style={{ color: "#6b7280", fontSize: "0.9rem" }} />
                    <span style={{ fontSize: "0.9rem" }}>
                      {exam.semester} • {exam.academicYear}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <FaInfoCircle style={{ color: "#6b7280", fontSize: "0.9rem" }} />
                    <span style={{ fontSize: "0.9rem" }}>
                      {exam.totalMarks} marks • Pass: {exam.passingMarks}
                    </span>
                  </div>
                </div>

                {/* Schedule Info */}
                <div style={{ marginBottom: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                    <FaCalendarAlt style={{ color: "#6b7280", fontSize: "0.9rem" }} />
                    <span style={{ fontSize: "0.9rem" }}>{formatDate(exam.examDate)}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                    <FaClock style={{ color: "#6b7280", fontSize: "0.9rem" }} />
                    <span style={{ fontSize: "0.9rem" }}>
                      {formatTime(exam.startTime)} - {formatTime(exam.endTime)} ({exam.duration} min)
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <FaMapMarkerAlt style={{ color: "#6b7280", fontSize: "0.9rem" }} />
                    <span style={{ fontSize: "0.9rem" }}>
                      {exam.venue?.roomNumber}, {exam.venue?.building}
                      {exam.venue?.floor && `, ${exam.venue.floor}`}
                    </span>
                  </div>
                </div>

                {/* Coordinator Info */}
                {exam.examCoordinator?.name && (
                  <div style={{ marginBottom: "1rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <FaUser style={{ color: "#6b7280", fontSize: "0.9rem" }} />
                      <span style={{ fontSize: "0.9rem" }}>
                        <strong>Coordinator:</strong> {exam.examCoordinator.name}
                      </span>
                    </div>
                  </div>
                )}

                {/* Instructions Preview */}
                {exam.instructions && (
                  <div style={{ marginBottom: "1rem" }}>
                    <div style={{ fontSize: "0.85rem", color: "#6b7280", lineHeight: "1.4" }}>
                      <strong>Instructions:</strong> {exam.instructions.length > 100 
                        ? `${exam.instructions.substring(0, 100)}...` 
                        : exam.instructions}
                    </div>
                  </div>
                )}

                {/* Materials and Prohibited Items */}
                {(exam.allowedMaterials?.length > 0 || exam.prohibitedItems?.length > 0) && (
                  <div style={{ fontSize: "0.85rem", color: "#6b7280" }}>
                    {exam.allowedMaterials?.length > 0 && (
                      <div style={{ marginBottom: "0.5rem" }}>
                        <strong>Allowed:</strong> {exam.allowedMaterials.slice(0, 2).join(", ")}
                        {exam.allowedMaterials.length > 2 && ` +${exam.allowedMaterials.length - 2} more`}
                      </div>
                    )}
                    {exam.prohibitedItems?.length > 0 && (
                      <div>
                        <strong>Prohibited:</strong> {exam.prohibitedItems.slice(0, 2).join(", ")}
                        {exam.prohibitedItems.length > 2 && ` +${exam.prohibitedItems.length - 2} more`}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ExamList;