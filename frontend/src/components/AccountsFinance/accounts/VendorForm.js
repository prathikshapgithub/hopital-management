import React, { useState } from "react";
import { addVendorPayment } from "../../../apis/accountsApi";
import { Form, Button, Card, Alert } from "react-bootstrap";

function VendorForm({ onSuccess }) {
  const [form, setForm] = useState({
    vendorName: "",
    amount: "",
    purpose: "",
    date: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    try {
      await addVendorPayment(form);
      setForm({ vendorName: "", amount: "", purpose: "", date: "" });
      setSuccess("Vendor payment added successfully!");
      if (onSuccess) onSuccess();
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      // handle error
    }
    setLoading(false);
  };

  return (
    <Card className="mb-3">
      <Card.Body>
        {success && <Alert variant="success">{success}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group>
            <Form.Label>Vendor Name</Form.Label>
            <Form.Control name="vendorName" value={form.vendorName} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Amount</Form.Label>
            <Form.Control type="number" name="amount" value={form.amount} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Purpose</Form.Label>
            <Form.Control name="purpose" value={form.purpose} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Date</Form.Label>
            <Form.Control type="date" name="date" value={form.date} onChange={handleChange} required />
          </Form.Group>
          <Button type="submit" disabled={loading} className="mt-2">
            {loading ? "Adding..." : "Add Payment"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default VendorForm;