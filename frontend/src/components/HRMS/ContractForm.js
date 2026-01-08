import React, { useState, useEffect } from "react";
import { addContract, fetchEmployees } from "../../apis/hrmsApi";
import { Form, Button, Card } from "react-bootstrap";

function ContractForm({ onSuccess }) {
  const [form, setForm] = useState({
    employee: "",
    contractType: "",
    startDate: "",
    endDate: "",
    document: null
  });
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees().then(res => setEmployees(res.data || []));
  }, []);

  const handleChange = e => {
    const { name, value, files } = e.target;
    if (name === "document") {
      setForm({ ...form, document: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value) formData.append(key, value);
      });
      await addContract(formData);
      setForm({ employee: "", contractType: "", startDate: "", endDate: "", document: null });
      if (onSuccess) onSuccess();
    } catch (error) {
      // handle error
    }
    setLoading(false);
  };

  return (
    <Card className="mb-3">
      <Card.Body>
        <Form onSubmit={handleSubmit} encType="multipart/form-data">
          <Form.Group>
            <Form.Label>Employee</Form.Label>
            <Form.Select name="employee" value={form.employee} onChange={handleChange} required>
              <option value="">Select Employee</option>
              {employees.map(emp => (
                <option key={emp._id} value={emp._id}>{emp.name}</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group>
            <Form.Label>Contract Type</Form.Label>
            <Form.Control name="contractType" value={form.contractType} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Start Date</Form.Label>
            <Form.Control type="date" name="startDate" value={form.startDate} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>End Date</Form.Label>
            <Form.Control type="date" name="endDate" value={form.endDate} onChange={handleChange} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Document (PDF)</Form.Label>
            <Form.Control type="file" name="document" accept="application/pdf" onChange={handleChange} required />
          </Form.Group>
          <Button type="submit" disabled={loading} className="mt-2">
            {loading ? "Uploading..." : "Add Contract"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default ContractForm;