import React, { useState, useEffect } from "react";
import { 
  fetchExams, 
  fetchEnrollments, 
  fetchDepartments, 
  addResult, 
  addBulkResults 
} from "../../../apis/collegeApi";

function ResultForm({ onSuccess, onCancel, showCancel }) {
  // Form state
  const [formData, setFormData] = useState({
    studentId: "",
    examId: "",
    obtainedMarks: "",
    evaluatedBy: {
      name: "",
      facultyId: "",
      email: ""
    },
    remarks: ""
  });

  // Bulk entry state
  const [isBulkEntry, setIsBulkEntry] = useState(false);
  const [bulkResults, setBulkResults] = useState([]);
  const [selectedExamForBulk, setSelectedExamForBulk] = useState("");

  // Data state
  const [exams, setExams] = useState([]);
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);

  // Loading states
  const [loading, setLoading] = useState(false);
  const [examLoading, setExamLoading] = useState(true);
  const [studentLoading, setStudentLoading] = useState(true);
  const [departmentLoading, setDepartmentLoading] = useState(true);

  // Selected exam details
  const [selectedExam, setSelectedExam] = useState(null);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setExamLoading(true);
      setStudentLoading(true);
      setDepartmentLoading(true);

      const [examsRes, studentsRes, departmentsRes] = await Promise.all([
        fetchExams(),
        fetchEnrollments(),
        fetchDepartments()
      ]);

      const examsData = Array.isArray(examsRes.data) ? examsRes.data : [];
      const studentsData = Array.isArray(studentsRes.data) ? studentsRes.data : [];
      const departmentsData = Array.isArray(departmentsRes.data) ? departmentsRes.data : [];

      console.log("Loaded data:", {
        exams: examsData.length,
        students: studentsData.length,
        departments: departmentsData.length
      });

      setExams(examsData);
      setStudents(studentsData);
      setDepartments(departmentsData);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setExamLoading(false);
      setStudentLoading(false);
      setDepartmentLoading(false);
    }
  };

  // Filter students when exam is selected
  useEffect(() => {
    if (formData.examId) {
      const exam = exams.find(e => e._id === formData.examId);
      if (exam) {
        setSelectedExam(exam);
        // Filter students by department and academic year
        const filtered = students.filter(student => 
          student.department && exam.department && 
          student.department.toString() === exam.department.toString() && 
          student.academicYear === exam.academicYear
        );
        
        console.log("Filtering students:", {
          examDepartment: exam.department,
          examAcademicYear: exam.academicYear,
          totalStudents: students.length,
          filteredStudents: filtered.length,
          exam: exam.examName
        });
        
        setFilteredStudents(filtered);
      }
    } else {
      setFilteredStudents(students);
      setSelectedExam(null);
    }
  }, [formData.examId, students, exams]);

  // Initialize filtered students when students are loaded
  useEffect(() => {
    if (students.length > 0 && filteredStudents.length === 0) {
      console.log("Initializing filtered students:", students.length);
      setFilteredStudents(students);
    }
  }, [students]);

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (isBulkEntry) {
        // Validate bulk results before submission
        const validResults = bulkResults.filter(result => 
          result.studentId && 
          result.obtainedMarks && 
          bulkResults[0]?.evaluatedBy?.name
        );
        
        if (validResults.length === 0) {
          alert("Please fill in all required fields for at least one result (Student, Marks, and Evaluator Name)");
          setLoading(false);
          return;
        }

        // Validate each result has required fields
        const invalidResults = validResults.filter(result => 
          !result.studentId || !result.obtainedMarks
        );

        if (invalidResults.length > 0) {
          alert("Please ensure all selected results have Student and Marks filled in");
          setLoading(false);
          return;
        }

        console.log("Submitting bulk results:", {
          results: validResults,
          examId: selectedExamForBulk
        });

        const response = await addBulkResults({
          results: validResults,
          examId: selectedExamForBulk
        });

        console.log("Bulk results response:", response);
        
        if (response.data.success > 0) {
          alert(`Successfully added ${response.data.success} results. ${response.data.errors.length} errors occurred.`);
        } else {
          alert("No results were added. Please check the data and try again.");
        }
      } else {
        // Validate single result
        if (!formData.studentId || !formData.examId || !formData.obtainedMarks || !formData.evaluatedBy.name) {
          alert("Please fill in all required fields: Student, Exam, Marks, and Evaluator Name");
          setLoading(false);
          return;
        }

        console.log("Submitting single result:", formData);

        const response = await addResult({
          studentId: formData.studentId,
          examId: formData.examId,
          obtainedMarks: parseInt(formData.obtainedMarks),
          evaluatedBy: formData.evaluatedBy,
          remarks: formData.remarks
        });

        console.log("Single result response:", response);
        alert("Result added successfully!");
      }
      
      // Reset form
      setFormData({
        studentId: "",
        examId: "",
        obtainedMarks: "",
        evaluatedBy: { name: "", facultyId: "", email: "" },
        remarks: ""
      });
      setBulkResults([]);
      setSelectedExamForBulk("");
      
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error adding result:", error);
      const errorMessage = error.response?.data?.error || error.message || "Error adding result";
      alert(`Error: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  const addBulkResultRow = () => {
    setBulkResults(prev => [...prev, {
      studentId: "",
      obtainedMarks: "",
      evaluatedBy: { name: "", facultyId: "", email: "" },
      remarks: ""
    }]);
  };

  const updateBulkResult = (index, field, value) => {
    setBulkResults(prev => prev.map((result, i) => {
      if (i === index) {
        if (field.includes('.')) {
          const [parent, child] = field.split('.');
          return {
            ...result,
            [parent]: {
              ...result[parent],
              [child]: value
            }
          };
        } else {
          return { ...result, [field]: value };
        }
      }
      return result;
    }));
  };

  const removeBulkResult = (index) => {
    setBulkResults(prev => prev.filter((_, i) => i !== index));
  };

  const calculateGrade = (marks, totalMarks) => {
    if (!marks || !totalMarks) return "";
    const percentage = (marks / totalMarks) * 100;
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B+";
    if (percentage >= 60) return "B";
    if (percentage >= 50) return "C+";
    if (percentage >= 40) return "C";
    if (percentage >= 35) return "D";
    return "F";
  };

  const calculateStatus = (marks, passingMarks) => {
    if (!marks || !passingMarks) return "";
    if (marks >= passingMarks) return "Pass";
    if ((marks / selectedExam?.totalMarks) * 100 >= 35) return "Supplementary";
    return "Fail";
  };

  return (
    <div style={{ width: "100%" }}>
      {/* Toggle between single and bulk entry */}
      <div style={{ marginBottom: "1rem", display: "flex", gap: "0.5rem" }}>
        <button
          type="button"
          onClick={() => setIsBulkEntry(false)}
          style={{
            background: !isBulkEntry ? "#eab308" : "#f3f4f6",
            color: !isBulkEntry ? "#fff" : "#374151",
            border: "none",
            borderRadius: 6,
            padding: "0.5rem 1rem",
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          Single Entry
        </button>
        <button
          type="button"
          onClick={() => setIsBulkEntry(true)}
          style={{
            background: isBulkEntry ? "#eab308" : "#f3f4f6",
            color: isBulkEntry ? "#fff" : "#374151",
            border: "none",
            borderRadius: 6,
            padding: "0.5rem 1rem",
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          Bulk Entry
        </button>
      </div>

      {!isBulkEntry ? (
        // Single Result Entry Form
        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <div>
              <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Exam *</label>
              {examLoading ? (
                <div style={{ padding: "0.7rem 1rem", color: "#888" }}>Loading...</div>
              ) : (
                <select
                  value={formData.examId}
                  onChange={e => handleInputChange("examId", e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: "0.7rem 1rem",
                    borderRadius: 6,
                    border: "1px solid #d1d5db",
                    fontSize: "1rem",
                    background: "#fff"
                  }}
                >
                  <option value="">Select Exam</option>
                  {exams.map(exam => (
                    <option key={exam._id} value={exam._id}>
                      {exam.examName} - {exam.subject} ({new Date(exam.examDate).toLocaleDateString()})
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Student *</label>
              {studentLoading ? (
                <div style={{ padding: "0.7rem 1rem", color: "#888" }}>Loading...</div>
              ) : (
                <select
                  value={formData.studentId}
                  onChange={e => handleInputChange("studentId", e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: "0.7rem 1rem",
                    borderRadius: 6,
                    border: "1px solid #d1d5db",
                    fontSize: "1rem",
                    background: "#fff"
                  }}
                >
                  <option value="">Select Student</option>
                  {filteredStudents.map(student => (
                    <option key={student._id} value={student.studentId}>
                      {student.studentName} ({student.studentId}) - {student.course}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Obtained Marks *</label>
              <input
                type="number"
                placeholder="Enter obtained marks"
                value={formData.obtainedMarks}
                onChange={e => handleInputChange("obtainedMarks", e.target.value)}
                required
                min="0"
                max={selectedExam?.totalMarks || 100}
                style={{
                  width: "100%",
                  padding: "0.7rem 1rem",
                  borderRadius: 6,
                  border: "1px solid #d1d5db",
                  fontSize: "1rem",
                }}
              />
              {selectedExam && (
                <div style={{ fontSize: "0.8rem", color: "#6b7280", marginTop: "0.25rem" }}>
                  Total: {selectedExam.totalMarks} | Passing: {selectedExam.passingMarks}
                </div>
              )}
            </div>

            <div>
              <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Grade</label>
              <div style={{
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                background: "#f9fafb",
                fontWeight: 600,
                color: "#374151"
              }}>
                {formData.obtainedMarks && selectedExam ? 
                  calculateGrade(parseInt(formData.obtainedMarks), selectedExam.totalMarks) : 
                  "—"
                }
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <div>
              <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Evaluator Name *</label>
              <input
                type="text"
                placeholder="Enter evaluator name"
                value={formData.evaluatedBy.name}
                onChange={e => handleInputChange("evaluatedBy.name", e.target.value)}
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
              <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Evaluator Email</label>
              <input
                type="email"
                placeholder="Enter evaluator email"
                value={formData.evaluatedBy.email}
                onChange={e => handleInputChange("evaluatedBy.email", e.target.value)}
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

          <div style={{ marginBottom: "1rem" }}>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Remarks</label>
            <textarea
              placeholder="Enter any remarks or comments"
              value={formData.remarks}
              onChange={e => handleInputChange("remarks", e.target.value)}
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

          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                background: "#eab308",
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
              {loading ? "Adding..." : "Add Result"}
            </button>
            {showCancel && (
              <button
                type="button"
                onClick={onCancel}
                style={{
                  background: "#fff",
                  color: "#eab308",
                  border: "1px solid #eab308",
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
      ) : (
        // Bulk Result Entry Form
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Select Exam for Bulk Entry *</label>
            <select
              value={selectedExamForBulk}
              onChange={e => setSelectedExamForBulk(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
                background: "#fff"
              }}
            >
              <option value="">Select Exam</option>
              {exams.map(exam => (
                <option key={exam._id} value={exam._id}>
                  {exam.examName} - {exam.subject} ({new Date(exam.examDate).toLocaleDateString()})
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <button
              type="button"
              onClick={addBulkResultRow}
              style={{
                background: "#10b981",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                padding: "0.5rem 1rem",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              + Add Student Result
            </button>
          </div>

          {bulkResults.length > 0 && (
            <div style={{ marginBottom: "1rem" }}>
              <h4 style={{ marginBottom: "0.5rem" }}>Student Results</h4>
              
              {/* Common Evaluator Information */}
              <div style={{ 
                border: "1px solid #d1d5db", 
                borderRadius: 6, 
                padding: "1rem", 
                marginBottom: "1rem",
                background: "#f0f9ff"
              }}>
                <h5 style={{ marginBottom: "0.5rem", color: "#0369a1" }}>Common Evaluator Information</h5>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={{ fontWeight: 500, marginBottom: 4, display: "block", fontSize: "0.9rem" }}>Evaluator Name *</label>
                    <input
                      type="text"
                      placeholder="Enter evaluator name"
                      value={bulkResults[0]?.evaluatedBy?.name || ""}
                      onChange={e => {
                        const value = e.target.value;
                        setBulkResults(prev => prev.map(result => ({
                          ...result,
                          evaluatedBy: { ...result.evaluatedBy, name: value }
                        })));
                      }}
                      style={{
                        width: "100%",
                        padding: "0.5rem",
                        borderRadius: 4,
                        border: "1px solid #d1d5db",
                        fontSize: "0.9rem"
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ fontWeight: 500, marginBottom: 4, display: "block", fontSize: "0.9rem" }}>Evaluator Email</label>
                    <input
                      type="email"
                      placeholder="Enter evaluator email"
                      value={bulkResults[0]?.evaluatedBy?.email || ""}
                      onChange={e => {
                        const value = e.target.value;
                        setBulkResults(prev => prev.map(result => ({
                          ...result,
                          evaluatedBy: { ...result.evaluatedBy, email: value }
                        })));
                      }}
                      style={{
                        width: "100%",
                        padding: "0.5rem",
                        borderRadius: 4,
                        border: "1px solid #d1d5db",
                        fontSize: "0.9rem"
                      }}
                    />
                  </div>
                </div>
              </div>

              {bulkResults.map((result, index) => (
                <div key={index} style={{ 
                  border: "1px solid #d1d5db", 
                  borderRadius: 6, 
                  padding: "1rem", 
                  marginBottom: "0.5rem",
                  background: "#f9fafb"
                }}>
                  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr auto", gap: "0.5rem", alignItems: "end" }}>
                    <div>
                      <label style={{ fontWeight: 500, marginBottom: 4, display: "block", fontSize: "0.9rem" }}>Student *</label>
                      <select
                        value={result.studentId}
                        onChange={e => updateBulkResult(index, "studentId", e.target.value)}
                        required
                        style={{
                          width: "100%",
                          padding: "0.5rem",
                          borderRadius: 4,
                          border: "1px solid #d1d5db",
                          fontSize: "0.9rem"
                        }}
                      >
                        <option value="">Select Student</option>
                        {students.map(student => (
                          <option key={student._id} value={student.studentId}>
                            {student.studentName} ({student.studentId})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontWeight: 500, marginBottom: 4, display: "block", fontSize: "0.9rem" }}>Marks *</label>
                      <input
                        type="number"
                        placeholder="Marks"
                        value={result.obtainedMarks}
                        onChange={e => updateBulkResult(index, "obtainedMarks", e.target.value)}
                        required
                        min="0"
                        max={exams.find(e => e._id === selectedExamForBulk)?.totalMarks || 100}
                        style={{
                          width: "100%",
                          padding: "0.5rem",
                          borderRadius: 4,
                          border: "1px solid #d1d5db",
                          fontSize: "0.9rem"
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ fontWeight: 500, marginBottom: 4, display: "block", fontSize: "0.9rem" }}>Grade</label>
                      <div style={{
                        padding: "0.5rem",
                        borderRadius: 4,
                        border: "1px solid #d1d5db",
                        background: "#fff",
                        fontSize: "0.9rem",
                        fontWeight: 600
                      }}>
                        {result.obtainedMarks ? calculateGrade(parseInt(result.obtainedMarks), exams.find(e => e._id === selectedExamForBulk)?.totalMarks || 100) : "—"}
                      </div>
                    </div>
                    <div>
                      <label style={{ fontWeight: 500, marginBottom: 4, display: "block", fontSize: "0.9rem" }}>Remarks</label>
                      <input
                        type="text"
                        placeholder="Optional remarks"
                        value={result.remarks || ""}
                        onChange={e => updateBulkResult(index, "remarks", e.target.value)}
                        style={{
                          width: "100%",
                          padding: "0.5rem",
                          borderRadius: 4,
                          border: "1px solid #d1d5db",
                          fontSize: "0.9rem"
                        }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeBulkResult(index)}
                      style={{
                        background: "#ef4444",
                        color: "#fff",
                        border: "none",
                        borderRadius: 4,
                        padding: "0.5rem",
                        cursor: "pointer",
                        fontSize: "0.8rem"
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              type="submit"
              disabled={loading || bulkResults.length === 0}
              style={{
                background: "#eab308",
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
              {loading ? "Adding..." : `Add ${bulkResults.length} Results`}
            </button>
            {showCancel && (
              <button
                type="button"
                onClick={onCancel}
                style={{
                  background: "#fff",
                  color: "#eab308",
                  border: "1px solid #eab308",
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
      )}
    </div>
  );
}

export default ResultForm;