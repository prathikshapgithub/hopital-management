import React, { useState } from "react";
import EmployeeAttendanceForm from "./EmployeeAttendanceForm";
import EmployeeAttendanceList from "./EmployeeAttendanceList";
import { Card, Row, Col } from "react-bootstrap";

function AttendanceSection() {
  const [refresh, setRefresh] = useState(false);

  const attendanceSummary = {
    present: 2,
    absent: 0,
    late: 1,
    attendanceRate: 92,
    todayRecords: 3,
  };

  return (
    <div className="p-4">
      <Card className="mb-4 shadow-sm" style={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '0.5rem' }}>
        <Card.Body className="d-flex justify-content-between align-items-center">
          <div>
            <h3 className="mb-1">Attendance & Biometric</h3>
            <p className="text-muted mb-0">Track and manage employee attendance</p>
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
              <i className="bi bi-clock fs-3" style={{ color: '#2196f3' }}></i>
            </div>
            <div>
              <div className="text-muted small">Today's Records</div>
              <div className="fs-5 fw-bold">{attendanceSummary.todayRecords}</div>
            </div>
          </div>
        </Card.Body>
      </Card>

      <Row className="mb-4">
        <Col md={3} className="mb-3 mb-md-0">
          <Card className="d-flex flex-row align-items-center justify-content-between p-3 text-white shadow-sm" style={{ backgroundColor: '#28a745', borderRadius: '0.5rem' }}>
            <div>
              <div className="fs-5">Present</div>
              <div className="fs-2 fw-bold">{attendanceSummary.present}</div>
            </div>
            <i className="bi bi-check-circle fs-1"></i>
          </Card>
        </Col>

        <Col md={3} className="mb-3 mb-md-0">
          <Card className="d-flex flex-row align-items-center justify-content-between p-3 text-white shadow-sm" style={{ backgroundColor: '#dc3545', borderRadius: '0.5rem' }}>
            <div>
              <div className="fs-5">Absent</div>
              <div className="fs-2 fw-bold">{attendanceSummary.absent}</div>
            </div>
            <i className="bi bi-x-circle fs-1"></i>
          </Card>
        </Col>

        <Col md={3} className="mb-3 mb-md-0">
          <Card className="d-flex flex-row align-items-center justify-content-between p-3 text-white shadow-sm" style={{ backgroundColor: '#ffc107', borderRadius: '0.5rem' }}>
            <div>
              <div className="fs-5">Late</div>
              <div className="fs-2 fw-bold">{attendanceSummary.late}</div>
            </div>
            <i className="bi bi-hourglass fs-1"></i>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="d-flex flex-row align-items-center justify-content-between p-3 text-white shadow-sm" style={{ backgroundColor: '#6f42c1', borderRadius: '0.5rem' }}>
            <div>
              <div className="fs-5">Attendance Rate</div>
              <div className="fs-2 fw-bold">{attendanceSummary.attendanceRate}%</div>
            </div>
            <i className="bi bi-bar-chart-fill fs-1"></i>
          </Card>
        </Col>
      </Row>

      <EmployeeAttendanceForm onSuccess={() => setRefresh(r => !r)} />
      <EmployeeAttendanceList refresh={refresh} />
    </div>
  );
}

export default AttendanceSection;