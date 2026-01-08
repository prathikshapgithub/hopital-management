import React, { useState, useEffect } from "react";
import { applyLeave, fetchHostels, fetchRooms } from "../../../apis/hostelApi";
import { Form, Button, Card, Row, Col, Modal } from "react-bootstrap";

function LeaveForm({ onSuccess, show, onHide }) {
  const [form, setForm] = useState({
    studentName: "",
    rollNumber: "",
    hostel: "",
    room: "",
    leaveType: "",
    fromDate: "",
    toDate: "",
    reason: ""
  });
  const [hostels, setHostels] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hostelLoading, setHostelLoading] = useState(true);
  const [roomLoading, setRoomLoading] = useState(false);

  useEffect(() => {
    loadHostels();
  }, []);

  const loadHostels = async () => {
    try {
      setHostelLoading(true);
      const response = await fetchHostels();
      setHostels(response.data || []);
    } catch (error) {
      console.error("Error loading hostels:", error);
      setHostels([]);
    } finally {
      setHostelLoading(false);
    }
  };

  const loadRooms = async (hostelId) => {
    if (!hostelId) {
      setRooms([]);
      return;
    }
    try {
      setRoomLoading(true);
      const response = await fetchRooms(hostelId);
      setRooms(response.data || []);
    } catch (error) {
      console.error("Error loading rooms:", error);
      setRooms([]);
    } finally {
      setRoomLoading(false);
    }
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Load rooms when hostel changes
    if (name === 'hostel') {
      setForm(prev => ({ ...prev, hostel: value, room: "" }));
      loadRooms(value);
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await applyLeave(form);
      setForm({ 
        studentName: "", 
        rollNumber: "", 
        hostel: "",
        room: "",
        leaveType: "", 
        fromDate: "", 
        toDate: "", 
        reason: "" 
      });
      if (onSuccess) onSuccess();
      if (onHide) onHide();
    } catch (error) {
      console.error("Error applying for leave:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setForm({ 
      studentName: "", 
      rollNumber: "", 
      hostel: "",
      room: "",
      leaveType: "", 
      fromDate: "", 
      toDate: "", 
      reason: "" 
    });
    if (onHide) onHide();
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton style={{ backgroundColor: '#2563eb', color: '#fff' }}>
        <Modal.Title>
          <i className="bi bi-calendar-plus me-2"></i>Apply for Hostel Leave
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-person me-2"></i>Student Name</Form.Label>
                <Form.Control 
                  name="studentName" 
                  value={form.studentName} 
                  onChange={handleChange} 
                  placeholder="Enter student name" 
                  required 
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-card-text me-2"></i>Roll Number</Form.Label>
                <Form.Control 
                  name="rollNumber" 
                  value={form.rollNumber} 
                  onChange={handleChange} 
                  placeholder="Enter roll number" 
                  required 
                />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-building me-2"></i>Hostel</Form.Label>
                {hostelLoading ? (
                  <div className="text-center">
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Loading hostels...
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
                        {hostel.name} - {hostel.location}
                      </option>
                    ))}
                  </Form.Select>
                )}
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-door-open me-2"></i>Room</Form.Label>
                {roomLoading ? (
                  <div className="text-center">
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Loading rooms...
                  </div>
                ) : (
                  <Form.Select 
                    name="room" 
                    value={form.room} 
                    onChange={handleChange} 
                    required
                    disabled={!form.hostel}
                  >
                    <option value="">Select Room</option>
                    {rooms.map(room => (
                      <option key={room._id} value={room.roomNumber}>
                        Room {room.roomNumber} - {room.type}
                      </option>
                    ))}
                  </Form.Select>
                )}
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-file-earmark-text me-2"></i>Leave Type</Form.Label>
                <Form.Control as="select" name="leaveType" value={form.leaveType} onChange={handleChange} required>
                  <option value="">Select leave type</option>
                  <option value="Emergency">Emergency</option>
                  <option value="Medical">Medical</option>
                  <option value="Personal">Personal</option>
                  <option value="Family Function">Family Function</option>
                  <option value="Academic">Academic</option>
                  <option value="Other">Other</option>
                </Form.Control>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-calendar-date me-2"></i>From Date</Form.Label>
                <Form.Control type="date" name="fromDate" value={form.fromDate} onChange={handleChange} required />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label><i className="bi bi-calendar-date me-2"></i>To Date</Form.Label>
                <Form.Control type="date" name="toDate" value={form.toDate} onChange={handleChange} required />
              </Form.Group>
            </Col>
          </Row>
          <Form.Group className="mb-3">
            <Form.Label><i className="bi bi-card-text me-2"></i>Reason</Form.Label>
            <Form.Control 
              as="textarea" 
              rows={3} 
              name="reason" 
              value={form.reason} 
              onChange={handleChange} 
              placeholder="Enter detailed reason for leave" 
              required 
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button 
          type="submit" 
          disabled={loading} 
          style={{ backgroundColor: '#2563eb', borderColor: '#2563eb' }}
          onClick={handleSubmit}
        >
          <i className="bi bi-calendar-check me-2"></i> 
          {loading ? "Applying..." : "Apply Leave"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default LeaveForm;