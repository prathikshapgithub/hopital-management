import React, { useState } from "react";
import { addSalary } from "../../../apis/accountsApi";
import { Form, Button, Card } from "react-bootstrap";

function SalaryForm({ onSuccess }) {
  const [form, setForm] = useState({
    employee: "",
    amount: "",
    month: "",
    year: "",
    date: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await addSalary(form);
      setForm({ employee: "", amount: "", month: "", year: "", date: "" });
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
            <Form.Label>Amount</Form.Label>
            <Form.Control type="number" name="amount" value={form.amount} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Month</Form.Label>
            <Form.Control name="month" value={form.month} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Year</Form.Label>
            <Form.Control name="year" value={form.year} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Date</Form.Label>
            <Form.Control type="date" name="date" value={form.date} onChange={handleChange} required />
          </Form.Group>
          <Button type="submit" disabled={loading} className="mt-2">
            {loading ? "Adding..." : "Add Salary"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default SalaryForm;