import React, { useEffect, useState } from "react";
import { fetchEnrollments, deleteEnrollment, updateFeePayment } from "../../../apis/collegeApi";
import EnrollmentForm from "./EnrollmentForm";

const departmentColors = {
  "Civil Engineering": "#4ade80",
  "Computer Science": "#60a5fa",
  "Business Administration": "#fbbf24",
  "Mechanical Engineering": "#a78bfa",
};

function EnrollmentList() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editData, setEditData] = useState(null);
  const [showEdit, setShowEdit] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [paymentAmount, setPaymentAmount] = useState("");

  useEffect(() => {
    fetchEnrollmentData();
  }, []);

  const fetchEnrollmentData = async () => {
    try {
      setLoading(true);
      const response = await fetchEnrollments();
      setEnrollments(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Error fetching enrollments:", error);
      setEnrollments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student enrollment?")) {
      try {
        await deleteEnrollment(id);
        fetchEnrollmentData();
      } catch (error) {
        console.error("Error deleting enrollment:", error);
        alert(error.response?.data?.error || "Error deleting enrollment");
      }
    }
  };

  const handleEdit = (enrollmentData) => {
    setEditData(enrollmentData);
    setShowEdit(true);
  };

  const handleEditSuccess = () => {
    setShowEdit(false);
    setEditData(null);
    fetchEnrollmentData();
  };

  const handleEditCancel = () => {
    setShowEdit(false);
    setEditData(null);
  };

  const handlePaymentClick = (student) => {
    setSelectedStudent(student);
    setPaymentAmount("");
    setShowPaymentModal(true);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (!paymentAmount || paymentAmount <= 0) {
      alert("Please enter a valid payment amount");
      return;
    }

    try {
      await updateFeePayment(selectedStudent._id, {
        paidAmount: Number(paymentAmount),
        paymentDate: new Date()
      });
      setShowPaymentModal(false);
      setSelectedStudent(null);
      setPaymentAmount("");
      fetchEnrollmentData();
    } catch (error) {
      console.error("Error updating payment:", error);
      alert(error.response?.data?.error || "Error updating payment");
    }
  };

  // Filter enrollments based on search term
  const filteredEnrollments = enrollments.filter(enroll => 
    enroll.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    enroll.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    enroll.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (enroll.department?.name || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case 'Paid': return { background: '#dcfce7', color: '#166534' };
      case 'Partial': return { background: '#fef3c7', color: '#92400e' };
      case 'Pending': return { background: '#fee2e2', color: '#991b1b' };
      default: return { background: '#e5e7eb', color: '#374151' };
    }
  };

  return (
    <div>
      {/* Edit Enrollment Modal */}
      {showEdit && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "2rem"
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 10,
              padding: "2rem",
              maxWidth: 1000,
              width: "100%",
              maxHeight: "90vh",
              overflow: "auto"
            }}
          >
            <div style={{ fontWeight: 600, fontSize: "1.2rem", color: "#2563eb", marginBottom: "1rem" }}>
              Edit Student Enrollment
            </div>
            <EnrollmentForm
              editData={editData}
              onSuccess={handleEditSuccess}
              onCancel={handleEditCancel}
              showCancel
            />
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && selectedStudent && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "2rem"
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 10,
              padding: "2rem",
              maxWidth: 500,
              width: "100%"
            }}
          >
            <div style={{ fontWeight: 600, fontSize: "1.2rem", color: "#2563eb", marginBottom: "1rem" }}>
              Update Fee Payment
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Student:</strong> {selectedStudent.studentName} ({selectedStudent.studentId})
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Current Status:</strong> 
              <span style={{ 
                ...getPaymentStatusColor(selectedStudent.feeStructure.paymentStatus),
                padding: "0.25rem 0.75rem", 
                borderRadius: 20, 
                fontSize: "0.875rem",
                fontWeight: 500,
                marginLeft: "0.5rem"
              }}>
                {selectedStudent.feeStructure.paymentStatus}
              </span>
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Total Amount:</strong> ₹{selectedStudent.feeStructure.totalAmount}
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Paid Amount:</strong> ₹{selectedStudent.feeStructure.paidAmount}
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Pending Amount:</strong> ₹{selectedStudent.feeStructure.pendingAmount}
            </div>
            
            <form onSubmit={handlePaymentSubmit}>
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ fontWeight: 500, marginBottom: 8, display: "block" }}>
                  Payment Amount *
                </label>
                <input
                  type="number"
                  placeholder="Enter payment amount"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  min="0"
                  max={selectedStudent.feeStructure.pendingAmount}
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
              <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
                <button
                  type="submit"
                  style={{
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    padding: "0.6rem 1.5rem",
                    fontWeight: 600,
                    fontSize: "1rem",
                    cursor: "pointer",
                  }}
                >
                  Update Payment
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowPaymentModal(false);
                    setSelectedStudent(null);
                    setPaymentAmount("");
                  }}
                  style={{
                    background: "#fff",
                    color: "#2563eb",
                    border: "1px solid #2563eb",
                    borderRadius: 6,
                    padding: "0.6rem 1.5rem",
                    fontWeight: 600,
                    fontSize: "1rem",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Enrollment Table */}
      <div
        style={{
          background: "#fff",
          borderRadius: 10,
          padding: "1.5rem",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          marginBottom: "2rem",
          border: "2px solid #2563eb"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <div style={{ fontWeight: 700, fontSize: "1.3rem", color: "#2563eb" }}>
            Enrolled Students
            <span style={{ color: "#6b7280", fontWeight: 400, fontSize: "1rem", marginLeft: 8 }}>
              Total: {enrollments.length} students
            </span>
          </div>
          <input
            type="text"
            placeholder="Search by name, ID, email or department"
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
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f3f4f6" }}>
                <th style={{ padding: "0.75rem", textAlign: "left" }}>#</th>
                <th style={{ padding: "0.75rem", textAlign: "left" }}>Student Info</th>
                <th style={{ padding: "0.75rem", textAlign: "left" }}>Academic</th>
                <th style={{ padding: "0.75rem", textAlign: "left" }}>Contact</th>
                <th style={{ padding: "0.75rem", textAlign: "left" }}>Fee Status</th>
                <th style={{ padding: "0.75rem", textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "2rem" }}>
                    Loading...
                  </td>
                </tr>
              ) : filteredEnrollments.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "2rem" }}>
                    {searchTerm ? "No matching enrollments found" : "No students enrolled yet"}
                  </td>
                </tr>
              ) : (
                filteredEnrollments.map((enroll, index) => (
                  <tr key={enroll._id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                    <td style={{ padding: "0.75rem" }}>{index + 1}</td>
                    <td style={{ padding: "0.75rem" }}>
                      <div>
                        <div style={{ fontWeight: 600, color: "#111827" }}>{enroll.studentName}</div>
                        <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                          ID: {enroll.studentId}
                        </div>
                        <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                          {enroll.gender} • {new Date(enroll.dateOfBirth).toLocaleDateString()}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "0.75rem" }}>
                      <div>
                        <div style={{ fontWeight: 500, color: "#374151" }}>{enroll.course}</div>
                        <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                          {enroll.academicYear}
                        </div>
                        <span style={{ 
                          background: departmentColors[enroll.department?.name] || "#e5e7eb",
                          color: "#222",
                          borderRadius: 6,
                          padding: "0.2rem 0.7rem",
                          fontWeight: 500,
                          fontSize: "0.875rem",
                        }}>
                          {enroll.department?.name || "N/A"}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: "0.75rem" }}>
                      <div>
                        <div style={{ color: "#2563eb" }}>{enroll.email}</div>
                        <div style={{ color: "#374151" }}>{enroll.phone}</div>
                        <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                          {enroll.address?.city}, {enroll.address?.state}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "0.75rem" }}>
                      <div>
                        <span style={{ 
                          ...getPaymentStatusColor(enroll.feeStructure.paymentStatus),
                          padding: "0.25rem 0.75rem", 
                          borderRadius: 20, 
                          fontSize: "0.875rem",
                          fontWeight: 500
                        }}>
                          {enroll.feeStructure.paymentStatus}
                        </span>
                        <div style={{ fontSize: "0.875rem", color: "#6b7280", marginTop: "0.25rem" }}>
                          Paid: ₹{enroll.feeStructure.paidAmount}
                        </div>
                        <div style={{ fontSize: "0.875rem", color: "#dc2626" }}>
                          Pending: ₹{enroll.feeStructure.pendingAmount}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "0.75rem", textAlign: "center" }}>
                      <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", flexWrap: "wrap" }}>
                        <button
                          onClick={() => handleEdit(enroll)}
                          style={{
                            background: "#2563eb",
                            color: "#fff",
                            border: "none",
                            borderRadius: 4,
                            padding: "0.5rem 1rem",
                            fontSize: "0.875rem",
                            cursor: "pointer",
                            fontWeight: 500
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handlePaymentClick(enroll)}
                          style={{
                            background: "#059669",
                            color: "#fff",
                            border: "none",
                            borderRadius: 4,
                            padding: "0.5rem 1rem",
                            fontSize: "0.875rem",
                            cursor: "pointer",
                            fontWeight: 500
                          }}
                        >
                          Payment
                        </button>
                        <button
                          onClick={() => handleDelete(enroll._id)}
                          style={{
                            background: "#dc2626",
                            color: "#fff",
                            border: "none",
                            borderRadius: 4,
                            padding: "0.5rem 1rem",
                            fontSize: "0.875rem",
                            cursor: "pointer",
                            fontWeight: 500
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
      </div>
    </div>
  );
}

export default EnrollmentList;