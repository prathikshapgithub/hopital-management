import React, { useEffect, useState } from "react";
import { fetchLeaves, updateLeaveStatus, deleteLeave } from "../../../apis/hostelApi";
import { Table, Button, Spinner, Badge } from "react-bootstrap";

function LeaveList({ refresh }) {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  const loadLeaves = () => {
    setLoading(true);
    fetchLeaves()
      .then(res => {
        setLeaves(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setLeaves([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadLeaves();
  }, [refresh]);

  const handleApprove = async (id) => {
    setActionLoading(id);
    try {
      await updateLeaveStatus(id, "approved");
      loadLeaves();
    } catch (error) {
      console.error("Error approving leave:", error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id) => {
    setActionLoading(id);
    try {
      await updateLeaveStatus(id, "rejected");
      loadLeaves();
    } catch (error) {
      console.error("Error rejecting leave:", error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this leave request?")) {
      return;
    }
    setActionLoading(id);
    try {
      await deleteLeave(id);
      loadLeaves();
    } catch (error) {
      console.error("Error deleting leave:", error);
    } finally {
      setActionLoading(null);
    }
  };

  // Helper function to get badge variant for status
  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return <Badge bg="warning" className="text-dark"><i className="bi bi-hourglass me-1"></i>Pending</Badge>;
      case 'approved':
        return <Badge bg="success"><i className="bi bi-check-circle me-1"></i>Approved</Badge>;
      case 'rejected':
        return <Badge bg="danger"><i className="bi bi-x-circle me-1"></i>Rejected</Badge>;
      default:
        return <Badge bg="secondary">{status || 'Pending'}</Badge>;
    }
  };

  // Calculate days between dates
  const calculateDays = (fromDate, toDate) => {
    if (!fromDate || !toDate) return '-';
    const start = new Date(fromDate);
    const end = new Date(toDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays + 1; // +1 to include both start and end dates
  };

  return (
    <div className="shadow-sm rounded-lg mt-4" style={{ backgroundColor: "#fff", borderRadius: "10px", border: "1px solid rgba(0,0,0,0.1)" }}>
      <div className="p-3" style={{ backgroundColor: '#2563eb', color: '#fff', borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }}>
        <h5 className="mb-0"><i className="bi bi-journal-text me-2"></i>Hostel Leave Requests</h5>
        <p className="mb-0" style={{ fontSize: '0.875rem' }}>View and manage all hostel leave requests</p>
      </div>

      <div className="table-responsive">
        <Table hover className="mb-0">
          <thead style={{ backgroundColor: "#f8f9fa" }}>
            <tr>
              <th scope="col" style={{ color: "#555" }}>#</th>
              <th scope="col" style={{ color: "#555" }}>Student Name</th>
              <th scope="col" style={{ color: "#555" }}>Roll Number</th>
              <th scope="col" style={{ color: "#555" }}>From</th>
              <th scope="col" style={{ color: "#555" }}>To</th>
              <th scope="col" style={{ color: "#555" }}>Days</th>
              <th scope="col" style={{ color: "#555" }}>Type</th>
              <th scope="col" style={{ color: "#555" }}>Reason</th>
              <th scope="col" style={{ color: "#555" }}>Status</th>
              <th scope="col" style={{ color: "#555" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="10" className="text-center py-4">
                  <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </Spinner>
                </td>
              </tr>
            ) : leaves.length === 0 ? (
              <tr>
                <td colSpan="10" className="text-center py-4 text-muted">No leave requests found.</td>
              </tr>
            ) : (
              leaves.map((leave, idx) => (
                <tr key={leave._id}>
                  <td style={{ color: "#555" }}>{idx + 1}</td>
                  <td style={{ color: "#333", fontWeight: "500" }}>
                    {leave.studentName || leave.student?.name || "Unknown"}
                  </td>
                  <td style={{ color: "#555" }}>
                    {leave.rollNumber || leave.student?.rollNumber || "N/A"}
                  </td>
                  <td style={{ color: "#555" }}>
                    {leave.fromDate ? new Date(leave.fromDate).toLocaleDateString() : "N/A"}
                  </td>
                  <td style={{ color: "#555" }}>
                    {leave.toDate ? new Date(leave.toDate).toLocaleDateString() : "N/A"}
                  </td>
                  <td style={{ color: "#555" }}>
                    {calculateDays(leave.fromDate, leave.toDate)}
                  </td>
                  <td style={{ color: "#555" }}>
                    {leave.leaveType || '-'}
                  </td>
                  <td style={{ color: "#555", maxWidth: "200px" }}>
                    <div style={{ 
                      overflow: "hidden", 
                      textOverflow: "ellipsis", 
                      whiteSpace: "nowrap",
                      cursor: "pointer"
                    }} 
                    title={leave.reason}>
                      {leave.reason}
                    </div>
                  </td>
                  <td>{getStatusBadge(leave.status)}</td>
                  <td>
                    {leave.status === "pending" && (
                      <>
                        <Button
                          variant="success"
                          size="sm"
                          onClick={() => handleApprove(leave._id)}
                          disabled={actionLoading === leave._id}
                          className="me-2"
                        >
                          {actionLoading === leave._id ? <Spinner size="sm" /> : "Approve"}
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleReject(leave._id)}
                          disabled={actionLoading === leave._id}
                        >
                          {actionLoading === leave._id ? <Spinner size="sm" /> : "Reject"}
                        </Button>
                      </>
                    )}
                    {(leave.status === "approved" || leave.status === "rejected") && (
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(leave._id)}
                        disabled={actionLoading === leave._id}
                      >
                        {actionLoading === leave._id ? <Spinner size="sm" /> : "Delete"}
                      </Button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>
    </div>
  );
}

export default LeaveList;