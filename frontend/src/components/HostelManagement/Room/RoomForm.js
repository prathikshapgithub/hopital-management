import React, { useState, useEffect } from "react";
import { createRoom, fetchHostels } from "../../../apis/hostelApi";
import { Form, Button, Row, Col, Spinner } from "react-bootstrap";

function RoomForm({ onSuccess }) {
  const [form, setForm] = useState({
    hostel: "",
    roomNumber: "",
    type: "single",
    capacity: 1
  });
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hostelLoading, setHostelLoading] = useState(true);

  useEffect(() => {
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
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await createRoom(form);
      setForm({ ...form, roomNumber: "" });
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error creating room:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <Row>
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
        <Col md={3}>
          <Form.Group className="mb-3">
            <Form.Label>Room Number</Form.Label>
            <Form.Control
              name="roomNumber"
              placeholder="Enter room number"
              value={form.roomNumber}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col md={3}>
          <Form.Group className="mb-3">
            <Form.Label>Type</Form.Label>
            <Form.Select
              name="type"
              value={form.type}
              onChange={handleChange}
              required
            >
              <option value="single">Single</option>
              <option value="double">Double</option>
              <option value="triple">Triple</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={3}>
          <Form.Group className="mb-3">
            <Form.Label>Capacity</Form.Label>
            <Form.Control
              name="capacity"
              type="number"
              min="1"
              max="4"
              value={form.capacity}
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
              Adding Room...
            </>
          ) : (
            "Add Room"
          )}
        </Button>
      </div>
    </Form>
  );
}

export default RoomForm;