import React, { useState, useEffect } from "react";
import { createComplaint, fetchHostels } from "../../../apis/hostelApi";
import { Form, Button, Row, Col, Spinner } from "react-bootstrap";

function ComplaintForm({ studentId, hostelId, onSuccess }) {
  const [form, setForm] = useState({
    student: studentId || "",
    hostel: hostelId || "",
    type: "",
    description: ""
  });
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hostelLoading, setHostelLoading] = useState(true);

  useEffect(() => {
    if (!hostelId) {
      setHostelLoading(true);
      fetchHostels()
        .then(res => {
          setHostels(Array.isArray(res.data) ? res.data : []);
          setHostelLoading(false);
        })
        .catch(() => {
          setHostels([]);
          setHostelLoading(false);
        });
    } else {
      setHostelLoading(false);
    }
  }, [hostelId]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await createComplaint(form);
      setForm({ ...form, type: "", description: "" });
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error creating complaint:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <Row>
        {!hostelId && (
          <Col md={3}>
            <Form.Group className="mb-3">
              <Form.Label>Hostel</Form.Label>
              {hostelLoading ? (
                <div className="text-center">
                  <Spinner animation="border" size="sm" />
                </div>
              ) : (
                <Form.Select
                  name="hostel"
                  value={form.hostel}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Hostel</option>
                  {hostels.map(hostel => (
                    <option key={hostel._id} value={hostel._id}>
                      {hostel.name}
                    </option>
                  ))}
                </Form.Select>
              )}
            </Form.Group>
          </Col>
        )}
        <Col md={hostelId ? 4 : 3}>
          <Form.Group className="mb-3">
            <Form.Label>Type</Form.Label>
            <Form.Select
              name="type"
              value={form.type}
              onChange={handleChange}
              required
            >
              <option value="">Select Type</option>
              <option value="maintenance">Maintenance</option>
              <option value="cleanliness">Cleanliness</option>
              <option value="security">Security</option>
              <option value="other">Other</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={hostelId ? 8 : 6}>
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              placeholder="Enter complaint description"
              value={form.description}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
      </Row>
      <div className="d-flex justify-content-end">
        <Button 
          variant="primary" 
          type="submit" 
          disabled={loading}
        >
          {loading ? (
            <>
              <Spinner animation="border" size="sm" className="me-2" />
              Submitting Complaint...
            </>
          ) : (
            "Submit Complaint"
          )}
        </Button>
      </div>
    </Form>
  );
}

export default ComplaintForm;