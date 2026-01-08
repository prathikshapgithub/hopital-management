import React, { useState } from "react";
import { applyLeave } from "../../apis/hrmsApi";
import { Form, Button, Card, Row, Col } from "react-bootstrap";

function LeaveRequestForm({ onSuccess }) {
  const [form, setForm] = useState({
    employee: "",
    leaveType: "",
    fromDate: "",
    toDate: "",
    reason: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await applyLeave(form);
      setForm({ employee: "", leaveType: "", fromDate: "", toDate: "", reason: "" });
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error applying for leave:", error);
      // handle error
    }
    setLoading(false);
  };

  return (
    <Card className="mb-4 shadow-sm">
      <div className="p-3" style={{ backgroundColor: '#8a2be2', color: '#fff', borderTopLeftRadius: '0.5rem', borderTopRightRadius: '0.5rem' }}>
        <h5 className="mb-0"><i className="bi bi-calendar-plus me-2"></i>Apply for Leave</h5>
        <p className="mb-0" style={{ fontSize: '0.875rem' }}>Submit a new leave application</p>
      </div>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-person me-2"></i>Employee Name/ID</Form.Label>
                <Form.Control name="employee" value={form.employee} onChange={handleChange} placeholder="Enter employee name or ID" required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-file-earmark-text me-2"></i>Leave Type</Form.Label>
                <Form.Control as="select" name="leaveType" value={form.leaveType} onChange={handleChange} required>
                  <option value="">Select leave type</option>
                  <option value="Casual">Casual</option>
                  <option value="Sick">Sick</option>
                  <option value="Earned">Earned</option>
                  <option value="Maternity">Maternity</option>
                  <option value="Paternity">Paternity</option>
                  <option value="Compensatory">Compensatory</option>
                </Form.Control>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-calendar-date me-2"></i>From Date</Form.Label>
                <Form.Control type="date" name="fromDate" value={form.fromDate} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-calendar-date me-2"></i>To Date</Form.Label>
                <Form.Control type="date" name="toDate" value={form.toDate} onChange={handleChange} required />
              </Form.Group>
            </Col>
          </Row>
          <Form.Group className="mb-3">
            <Form.Label><i className="bi bi-card-text me-2"></i>Reason</Form.Label>
            <Form.Control as="textarea" rows={3} name="reason" value={form.reason} onChange={handleChange} placeholder="Enter reason for leave" required />
          </Form.Group>
          <div className="d-flex justify-content-end">
            <Button type="submit" disabled={loading} className="mt-3 px-4 py-2 d-flex align-items-center" style={{ backgroundColor: '#8a2be2', borderColor: '#8a2be2' }}>
              <i className="bi bi-calendar-check me-2"></i> {loading ? "Applying..." : "Apply Leave"}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default LeaveRequestForm;