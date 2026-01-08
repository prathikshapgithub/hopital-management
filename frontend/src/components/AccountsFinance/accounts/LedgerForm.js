import React, { useState } from "react";
import { addLedger } from "../../../apis/accountsApi";
import { Form, Button, Card } from "react-bootstrap";

function LedgerForm({ onSuccess }) {
  const [form, setForm] = useState({
    entryType: "",
    description: "",
    amount: "",
    date: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await addLedger(form);
      setForm({ entryType: "", description: "", amount: "", date: "" });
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
            <Form.Label>Entry Type</Form.Label>
            <Form.Select name="entryType" value={form.entryType} onChange={handleChange} required>
              <option value="">Select Type</option>
              <option value="Credit">Credit</option>
              <option value="Debit">Debit</option>
            </Form.Select>
          </Form.Group>
          <Form.Group>
            <Form.Label>Description</Form.Label>
            <Form.Control name="description" value={form.description} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Amount</Form.Label>
            <Form.Control type="number" name="amount" value={form.amount} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Date</Form.Label>
            <Form.Control type="date" name="date" value={form.date} onChange={handleChange} required />
          </Form.Group>
          <Button type="submit" disabled={loading} className="mt-2">
            {loading ? "Adding..." : "Add Entry"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default LedgerForm;