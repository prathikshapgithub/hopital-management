import React, { useState } from "react";
import { addEmployee } from "../../apis/hrmsApi";
// ... existing code ...
import { Form, Button, Card, Row, Col } from "react-bootstrap"; // Import Row and Col

// Removed onCancel prop as the toggle logic is now handled by parent component's state
function EmployeeProfileForm({ onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    role: "",
    joiningDate: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await addEmployee(form);
      setForm({ name: "", email: "", phone: "", department: "", role: "", joiningDate: "" });
      if (onSuccess) onSuccess(); // Call onSuccess to switch to list view
    } catch (error) {
      console.error("Error adding employee:", error); // Added error logging
      // handle error
    }
    setLoading(false);
  };

  return (
    <Card className="mb-3 shadow-sm"> {/* Added shadow-sm for consistency */}
      {/* Blue header bar */}
      <div className="p-3" style={{ backgroundColor: '#007bff', color: '#fff', borderTopLeftRadius: '0.5rem', borderTopRightRadius: '0.5rem' }}>
        <h5 className="mb-0">Add New Employee</h5>
        <p className="mb-0" style={{ fontSize: '0.875rem' }}>in the details below to add a new team member</p>
      </div>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Row> {/* Start of two-column layout */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-person me-2"></i>Full Name</Form.Label>
                <Form.Control name="name" value={form.name} onChange={handleChange} placeholder="Enter employee's full name" required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-envelope me-2"></i>Email Address</Form.Label>
                <Form.Control type="email" name="email" value={form.email} onChange={handleChange} placeholder="employee@company.com" required />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-phone me-2"></i>Phone Number</Form.Label>
                <Form.Control name="phone" value={form.phone} onChange={handleChange} placeholder="Enter phone number" required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-building me-2"></i>Department</Form.Label>
                <Form.Control name="department" value={form.department} onChange={handleChange} placeholder="Select department" required />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-briefcase me-2"></i>Job Role</Form.Label>
                <Form.Control name="role" value={form.role} onChange={handleChange} placeholder="Enter job role/position" required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-calendar-date me-2"></i>Joining Date</Form.Label>
                <Form.Control type="date" name="joiningDate" value={form.joiningDate} onChange={handleChange} placeholder="dd-mm-yyyy" required />
              </Form.Group>
            </Col>
          </Row>
          <Button type="submit" disabled={loading} className="mt-3 px-4 py-2 d-flex align-items-center">
            <i className="bi bi-person-plus me-2"></i> {loading ? "Adding..." : "Add Employee"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default EmployeeProfileForm;