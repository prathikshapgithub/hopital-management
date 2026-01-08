import React, { useEffect, useState } from "react";
import { fetchResults, getResultStats, deleteResult, updateResult, fetchDepartments } from "../../../apis/collegeApi";

const gradeColors = {
  "A+": "#10b981",
  "A": "#059669",
  "B+": "#0d9488",
  "B": "#0891b2",
  "C+": "#0ea5e9",
  "C": "#3b82f6",
  "D": "#f59e0b",
  "F": "#ef4444",
};

const statusColors = {
  "Pass": "#bbf7d0",
  "Fail": "#fecaca",
  "Supplementary": "#fef3c7",
  "Reappear": "#fecaca",
};

function ResultList() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedPublished, setSelectedPublished] = useState("");
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  
  // Departments for filter
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    loadResults();
    loadStats();
    loadDepartments();
  }, [currentPage, searchTerm, selectedDepartment, selectedSemester, selectedStatus, selectedPublished]);

  const loadResults = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 10,
        search: searchTerm,
        department: selectedDepartment,
        semester: selectedSemester,
        status: selectedStatus,
        isPublished: selectedPublished
      };

      const response = await fetchResults(params);
      setResults(response.data.data || []);
      setTotalPages(response.data.pagination?.total || 1);
      setTotalResults(response.data.pagination?.totalResults || 0);
    } catch (error) {
      console.error("Error loading results:", error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    setStatsLoading(true);
    try {
      const params = {
        department: selectedDepartment,
        semester: selectedSemester
      };
      const response = await getResultStats(params);
      setStats(response.data);
    } catch (error) {
      console.error("Error loading stats:", error);
    } finally {
      setStatsLoading(false);
    }
  };

  const loadDepartments = async () => {
    try {
      const response = await fetchDepartments();
      setDepartments(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Error loading departments:", error);
      setDepartments([]);
    }
  };

  const handleDelete = async (resultId) => {
    if (window.confirm("Are you sure you want to delete this result?")) {
      try {
        await deleteResult(resultId);
        loadResults();
        loadStats();
      } catch (error) {
        console.error("Error deleting result:", error);
        alert("Error deleting result");
      }
    }
  };

  const handlePublishToggle = async (resultId, currentStatus) => {
    try {
      await updateResult(resultId, { isPublished: !currentStatus });
      loadResults();
    } catch (error) {
      console.error("Error updating result:", error);
      alert("Error updating result");
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedDepartment("");
    setSelectedSemester("");
    setSelectedStatus("");
    setSelectedPublished("");
    setCurrentPage(1);
  };

  const getGradeColor = (grade) => {
    return gradeColors[grade] || "#6b7280";
  };

  const getStatusColor = (status) => {
    return statusColors[status] || "#e5e7eb";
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
      {/* Header with Stats */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: "1.3rem" }}>
            All Results
            <span style={{ color: "#6b7280", fontWeight: 400, fontSize: "1rem", marginLeft: 8 }}>
              Total: {totalResults} results
            </span>
          </div>
          {stats && (
            <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem", fontSize: "0.9rem" }}>
              <span style={{ color: "#10b981" }}>Pass: {stats.passCount}</span>
              <span style={{ color: "#ef4444" }}>Fail: {stats.failCount}</span>
              <span style={{ color: "#f59e0b" }}>Supplementary: {stats.supplementaryCount}</span>
              <span style={{ color: "#3b82f6" }}>Avg: {stats.averagePercentage}%</span>
            </div>
          )}
        </div>
        <input
          type="text"
          placeholder="Search by student, exam, or subject..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "0.6rem 1rem",
            borderRadius: 6,
            border: "1px solid #d1d5db",
            fontSize: "1rem",
            width: 250,
          }}
        />
      </div>

      {/* Filters */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", 
        gap: "1rem", 
        marginBottom: "1.5rem",
        padding: "1rem",
        background: "#f9fafb",
        borderRadius: 6
      }}>
        <div>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block", fontSize: "0.9rem" }}>Department</label>
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            style={{
              width: "100%",
              padding: "0.5rem",
              borderRadius: 4,
              border: "1px solid #d1d5db",
              fontSize: "0.9rem"
            }}
          >
            <option value="">All Departments</option>
            {departments.map(dept => (
              <option key={dept._id} value={dept._id}>{dept.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block", fontSize: "0.9rem" }}>Semester</label>
          <select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
            style={{
              width: "100%",
              padding: "0.5rem",
              borderRadius: 4,
              border: "1px solid #d1d5db",
              fontSize: "0.9rem"
            }}
          >
            <option value="">All Semesters</option>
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
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block", fontSize: "0.9rem" }}>Status</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            style={{
              width: "100%",
              padding: "0.5rem",
              borderRadius: 4,
              border: "1px solid #d1d5db",
              fontSize: "0.9rem"
            }}
          >
            <option value="">All Status</option>
            <option value="Pass">Pass</option>
            <option value="Fail">Fail</option>
            <option value="Supplementary">Supplementary</option>
            <option value="Reappear">Reappear</option>
          </select>
        </div>

        <div>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block", fontSize: "0.9rem" }}>Published</label>
          <select
            value={selectedPublished}
            onChange={(e) => setSelectedPublished(e.target.value)}
            style={{
              width: "100%",
              padding: "0.5rem",
              borderRadius: 4,
              border: "1px solid #d1d5db",
              fontSize: "0.9rem"
            }}
          >
            <option value="">All</option>
            <option value="true">Published</option>
            <option value="false">Not Published</option>
          </select>
        </div>

        <div style={{ display: "flex", alignItems: "end" }}>
          <button
            onClick={clearFilters}
            style={{
              background: "#6b7280",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              padding: "0.5rem 1rem",
              fontSize: "0.9rem",
              cursor: "pointer"
            }}
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Results Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th style={{ padding: "0.75rem", textAlign: "left" }}>#</th>
              <th style={{ padding: "0.75rem", textAlign: "left" }}>Student</th>
              <th style={{ padding: "0.75rem", textAlign: "left" }}>Exam Details</th>
              <th style={{ padding: "0.75rem", textAlign: "left" }}>Marks</th>
              <th style={{ padding: "0.75rem", textAlign: "left" }}>Grade</th>
              <th style={{ padding: "0.75rem", textAlign: "left" }}>Status</th>
              <th style={{ padding: "0.75rem", textAlign: "left" }}>Published</th>
              <th style={{ padding: "0.75rem", textAlign: "left" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8} style={{ textAlign: "center", padding: "2rem" }}>
                  Loading...
                </td>
              </tr>
            ) : results.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: "center", padding: "2rem" }}>
                  {searchTerm || selectedDepartment || selectedSemester || selectedStatus ? 
                    "No matching results found" : 
                    "No results added yet"
                  }
                </td>
              </tr>
            ) : (
              results.map((result, index) => (
                <tr key={result._id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "0.75rem" }}>{(currentPage - 1) * 10 + index + 1}</td>
                  <td style={{ padding: "0.75rem" }}>
                    <div>
                      <div style={{ fontWeight: 600, color: "#374151" }}>
                        {result.studentName}
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                        ID: {result.studentId}
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                        {result.course} - {result.academicYear}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    <div>
                      <div style={{ fontWeight: 600, color: "#374151" }}>
                        {result.examName}
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                        {result.subject} - {result.examType}
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                        {new Date(result.examDate).toLocaleDateString()}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    <div>
                      <div style={{ fontWeight: 600, color: result.obtainedMarks >= result.passingMarks ? "#16a34a" : "#dc2626" }}>
                        {result.obtainedMarks}/{result.totalMarks}
                      </div>
                      <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                        {result.percentage.toFixed(1)}%
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    <span
                      style={{
                        background: getGradeColor(result.grade),
                        color: "#fff",
                        borderRadius: 6,
                        padding: "0.2rem 0.7rem",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                      }}
                    >
                      {result.grade}
                    </span>
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    <span
                      style={{
                        background: getStatusColor(result.resultStatus),
                        color: "#374151",
                        borderRadius: 6,
                        padding: "0.2rem 0.7rem",
                        fontWeight: 500,
                        fontSize: "0.9rem",
                      }}
                    >
                      {result.resultStatus}
                    </span>
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    <button
                      onClick={() => handlePublishToggle(result._id, result.isPublished)}
                      style={{
                        background: result.isPublished ? "#10b981" : "#6b7280",
                        color: "#fff",
                        border: "none",
                        borderRadius: 4,
                        padding: "0.3rem 0.8rem",
                        fontSize: "0.8rem",
                        cursor: "pointer"
                      }}
                    >
                      {result.isPublished ? "Published" : "Not Published"}
                    </button>
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button
                        onClick={() => handleDelete(result._id)}
                        style={{
                          background: "#ef4444",
                          color: "#fff",
                          border: "none",
                          borderRadius: 4,
                          padding: "0.3rem 0.6rem",
                          fontSize: "0.8rem",
                          cursor: "pointer"
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ 
          display: "flex", 
          justifyContent: "center", 
          alignItems: "center", 
          gap: "0.5rem", 
          marginTop: "1.5rem" 
        }}>
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            style={{
              background: currentPage === 1 ? "#d1d5db" : "#eab308",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              padding: "0.5rem 1rem",
              cursor: currentPage === 1 ? "not-allowed" : "pointer"
            }}
          >
            Previous
          </button>
          
          <span style={{ padding: "0.5rem 1rem" }}>
            Page {currentPage} of {totalPages}
          </span>
          
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            style={{
              background: currentPage === totalPages ? "#d1d5db" : "#eab308",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              padding: "0.5rem 1rem",
              cursor: currentPage === totalPages ? "not-allowed" : "pointer"
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default ResultList;