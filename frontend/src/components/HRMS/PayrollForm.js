import React, { useState } from "react";
import { generatePayroll } from "../../apis/hrmsApi";
import { Form, Button, Card, Row, Col } from "react-bootstrap";

function PayrollForm({ onSuccess }) {
  const [form, setForm] = useState({
    employee: "",
    month: "",
    year: "",
    basic: "",
    allowances: "",
    deductions: "",
    netPay: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      // Calculate netPay
      const netPay = Number(form.basic) + Number(form.allowances) - Number(form.deductions);
      await generatePayroll({ ...form, netPay });
      setForm({ employee: "", month: "", year: "", basic: "", allowances: "", deductions: "", netPay: "" });
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error generating payroll:", error);
      // handle error
    }
    setLoading(false);
  };

  return (
    <Card className="mb-4 shadow-sm">
      <div className="p-3" style={{ backgroundColor: '#28a745', color: '#fff', borderTopLeftRadius: '0.5rem', borderTopRightRadius: '0.5rem' }}>
        <h5 className="mb-0"><i className="bi bi-calculator me-2"></i>Generate Payroll</h5>
        <p className="mb-0" style={{ fontSize: '0.875rem' }}>Enter employee details to generate payroll</p>
      </div>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-person me-2"></i>Employee Name/ID</Form.Label>
                <Form.Control name="employee" value={form.employee} onChange={handleChange} placeholder="Enter employee name or ID" required />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-calendar-date me-2"></i>Month</Form.Label>
                <Form.Control as="select" name="month" value={form.month} onChange={handleChange} required>
                  <option value="">Select month</option>
                  <option value="January">January</option>
                  <option value="February">February</option>
                  <option value="March">March</option>
                  <option value="April">April</option>
                  <option value="May">May</option>
                  <option value="June">June</option>
                  <option value="July">July</option>
                  <option value="August">August</option>
                  <option value="September">September</option>
                  <option value="October">October</option>
                  <option value="November">November</option>
                  <option value="December">December</option>
                </Form.Control>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-calendar-date me-2"></i>Year</Form.Label>
                <Form.Control name="year" value={form.year} onChange={handleChange} placeholder="Enter year" required />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-currency-dollar me-2"></i>Basic Salary</Form.Label>
                <Form.Control type="number" name="basic" value={form.basic} onChange={handleChange} placeholder="Enter basic salary" required />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-currency-dollar me-2"></i>Allowances</Form.Label>
                <Form.Control type="number" name="allowances" value={form.allowances} onChange={handleChange} placeholder="Enter allowances" required />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-currency-dollar me-2"></i>Deductions</Form.Label>
                <Form.Control type="number" name="deductions" value={form.deductions} onChange={handleChange} placeholder="Enter deductions" required />
              </Form.Group>
            </Col>
          </Row>
          <div className="d-flex justify-content-end">
            <Button type="submit" disabled={loading} className="mt-3 px-4 py-2 d-flex align-items-center" variant="success">
              <i className="bi bi-calculator me-2"></i> {loading ? "Generating..." : "Generate Payroll"}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default PayrollForm;