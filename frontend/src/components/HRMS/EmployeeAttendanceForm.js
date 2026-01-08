import React, { useState } from "react";
import { markEmployeeAttendance } from "../../apis/hrmsApi";
import { Form, Button, Card } from "react-bootstrap";

function EmployeeAttendanceForm({ onSuccess }) {
  const [form, setForm] = useState({
    employee: "",
    date: "",
    status: "Present",
    method: "Manual" // or "Biometric"
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await markEmployeeAttendance(form);
      setForm({ employee: "", date: "", status: "Present", method: "Manual" });
      if (onSuccess) onSuccess();
    } catch (error) {
      // handle error
    }
    setLoading(false);
  };

  return (
    <Card className="mb-3">
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group>
            <Form.Label>Employee Name/ID</Form.Label>
            <Form.Control name="employee" value={form.employee} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Date</Form.Label>
            <Form.Control type="date" name="date" value={form.date} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Status</Form.Label>
            <Form.Select name="status" value={form.status} onChange={handleChange}>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </Form.Select>
          </Form.Group>
          <Form.Group>
            <Form.Label>Method</Form.Label>
            <Form.Select name="method" value={form.method} onChange={handleChange}>
              <option value="Manual">Manual</option>
              <option value="Biometric">Biometric</option>
            </Form.Select>
          </Form.Group>
          <Button type="submit" disabled={loading} className="mt-2">
            {loading ? "Marking..." : "Mark Attendance"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default EmployeeAttendanceForm;