import React, { useState } from "react";
import LeaveRequestForm from "./LeaveRequestForm";
import LeaveRequestList from "./LeaveRequestList";
import { Card, Row, Col } from "react-bootstrap";

function LeaveManagementSection() {
  const [refresh, setRefresh] = useState(false);

  const leaveSummary = {
    pending: 1,
    approved: 1,
    rejected: 0,
    totalRequests: 2,
  };

  return (
    <div className="p-4">
      <Card className="mb-4 shadow-sm" style={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '0.5rem' }}>
        <Card.Body className="d-flex justify-content-between align-items-center">
          <div>
            <h3 className="mb-1">Leave Management</h3>
            <p className="text-muted mb-0">Manage employee leave requests and applications</p>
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

      <LeaveRequestForm onSuccess={() => setRefresh(r => !r)} />
      <LeaveRequestList refresh={refresh} />
    </div>
  );
}

export default LeaveManagementSection;