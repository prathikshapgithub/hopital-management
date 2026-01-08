import React, { useState } from "react";
import { addDepartment } from "../../apis/hrmsApi";
import { Form, Button, Card } from "react-bootstrap";

function DepartmentForm({ onSuccess }) {
  const [form, setForm] = useState({ name: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ name: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDepartment(form);
      setForm({ name: "" });
      if (onSuccess) onSuccess();
    } catch (error) {}
    setLoading(false);
  };

  return (
    <Card className="mb-3">
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group>
            <Form.Label>Department Name</Form.Label>
            <Form.Control name="name" value={form.name} onChange={handleChange} required />
          </Form.Group>
          <Button type="submit" disabled={loading} className="mt-2">
            {loading ? "Adding..." : "Add Department"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default DepartmentForm;