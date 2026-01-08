import React, { useState, useEffect } from "react";
import { addBudget } from "../../../apis/accountsApi";
import { Form, Button, Card, Alert } from "react-bootstrap";
import { fetchDepartments } from '../../../apis/collegeApi';

function BudgetForm({ onSuccess }) {
  const [form, setForm] = useState({
    departid: "",
    amount: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    fetchDepartments()
      .then(res => setDepartments(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await addBudget({ department: form.departid, amount: form.amount });
      setForm({ departid: "", amount: "" });
      if (onSuccess) onSuccess();
    } catch (error) {
      setError(error.response?.data?.error || "Failed to add budget");
    }
    setLoading(false);
  };

  return (
    <Card className="mb-3">
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group>
            <Form.Label>Department</Form.Label>
            <Form.Select name="departid" value={form.departid} onChange={handleChange} required>
              <option value="">Select Department</option>
              {departments.map(d => (
                <option key={d._id} value={d._id}>{d.name}</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group>
            <Form.Label>Amount</Form.Label>
            <Form.Control type="number" name="amount" value={form.amount} onChange={handleChange} required />
          </Form.Group>
          {error && <Alert variant="danger">{error}</Alert>}
          <Button type="submit" disabled={loading} className="mt-2">
            {loading ? "Adding..." : "Add Budget"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default BudgetForm;