import React, { useState, useEffect } from "react";
import LeaveForm from "./LeaveForm";
import LeaveList from "./LeaveList";
import { fetchLeaves } from "../../../apis/hostelApi";
import { Card, Row, Col } from "react-bootstrap";

function LeavePage() {
  const [refresh, setRefresh] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [leaveSummary, setLeaveSummary] = useState({
    pending: 0,
    approved: 0,
    rejected: 0,
    totalRequests: 0,
  });

  const loadLeaveSummary = async () => {
    try {
      const response = await fetchLeaves();
      const leaves = Array.isArray(response.data) ? response.data : [];
      
      const summary = {
        pending: leaves.filter(leave => leave.status?.toLowerCase() === 'pending').length,
        approved: leaves.filter(leave => leave.status?.toLowerCase() === 'approved').length,
        rejected: leaves.filter(leave => leave.status?.toLowerCase() === 'rejected').length,
        totalRequests: leaves.length,
      };
      
      setLeaveSummary(summary);
    } catch (error) {
      console.error("Error loading leave summary:", error);
    }
  };

  useEffect(() => {
    loadLeaveSummary();
  }, [refresh]);

  const handleSuccess = () => {
    setRefresh(r => !r);
  };

  const handleShowForm = () => {
    setShowForm(true);
  };

  const handleHideForm = () => {
    setShowForm(false);
  };

  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", padding: "2rem 0" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontWeight: 700, fontSize: "2.2rem", marginBottom: 0 }}>Hostel Leave Management</h1>
          <div style={{ color: "#6b7280", fontSize: "1.1rem" }}>
            Manage student leave requests and approvals
          </div>
        </div>
        <button
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "0.6rem 1.5rem",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}
          onClick={handleShowForm}
        >
          <i className="bi bi-calendar-plus"></i>
          Apply for Leave
        </button>
      </div>

      {/* Summary Card */}
      <Card className="mb-4 shadow-sm" style={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '0.5rem' }}>
        <Card.Body className="d-flex justify-content-between align-items-center">
          <div>
            <h3 className="mb-1">Leave Management</h3>
            <p className="text-muted mb-0">Manage student leave requests and applications</p>
          </div>
          <div className="d-flex align-items-center">
            <div
              className="d-flex align-items-center justify-content-center me-3"
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '0.5rem',
                backgroundColor: '#e3f2fd',
                border: '1px solid #bbdefb'
              }}
            >
              <i className="bi bi-calendar-check fs-3" style={{ color: '#2196f3' }}></i>
            </div>
            <div>
              <div className="text-muted small">Total Requests</div>
              <div className="fs-5 fw-bold">{leaveSummary.totalRequests}</div>
            </div>
          </div>
        </Card.Body>
      </Card>

      {/* Status Summary Boxes */}
      <Row className="mb-4">
        <Col md={4} className="mb-3 mb-md-0">
          <Card className="d-flex flex-row align-items-center justify-content-between p-3 text-white shadow-sm" style={{ backgroundColor: '#ffc107', borderRadius: '0.5rem' }}>
            <div>
              <div className="fs-5">Pending</div>
              <div className="fs-2 fw-bold">{leaveSummary.pending}</div>
            </div>
            <i className="bi bi-hourglass fs-1"></i>
          </Card>
        </Col>

        <Col md={4} className="mb-3 mb-md-0">
          <Card className="d-flex flex-row align-items-center justify-content-between p-3 text-white shadow-sm" style={{ backgroundColor: '#28a745', borderRadius: '0.5rem' }}>
            <div>
              <div className="fs-5">Approved</div>
              <div className="fs-2 fw-bold">{leaveSummary.approved}</div>
            </div>
            <i className="bi bi-check-circle fs-1"></i>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="d-flex flex-row align-items-center justify-content-between p-3 text-white shadow-sm" style={{ backgroundColor: '#dc3545', borderRadius: '0.5rem' }}>
            <div>
              <div className="fs-5">Rejected</div>
              <div className="fs-2 fw-bold">{leaveSummary.rejected}</div>
            </div>
            <i className="bi bi-x-circle fs-1"></i>
          </Card>
        </Col>
      </Row>

      {/* Leave List */}
      <LeaveList refresh={refresh} />
      
      {/* Leave Form Modal */}
      <LeaveForm 
        onSuccess={handleSuccess} 
        show={showForm} 
        onHide={handleHideForm}
      />
    </div>
  );
}

export default LeavePage;