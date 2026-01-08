import React, { useState, useEffect } from "react";
import { logVisitor, fetchHostels, fetchRooms, fetchStudents } from "../../../apis/hostelApi";
import { Form, Button, Row, Col, Spinner } from "react-bootstrap";

function VisitorForm({ studentId, onSuccess }) {
  const [form, setForm] = useState({
    studentName: "",
    rollNumber: "",
    hostel: "",
    roomNumber: "",
    visitorName: "",
    relation: "",
    inTime: "",
    outTime: ""
  });
  const [loading, setLoading] = useState(false);
  const [hostels, setHostels] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [students, setStudents] = useState([]);
  const [hostelLoading, setHostelLoading] = useState(true);
  const [roomLoading, setRoomLoading] = useState(false);
  const [studentLoading, setStudentLoading] = useState(true);

  useEffect(() => {
    loadHostels();
    loadStudents();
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

  const loadStudents = async () => {
    try {
      setStudentLoading(true);
      const response = await fetchStudents();
      setStudents(response.data || []);
    } catch (error) {
      console.error("Error loading students:", error);
      setStudents([]);
    } finally {
      setStudentLoading(false);
    }
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Load rooms when hostel changes
    if (name === 'hostel') {
      setForm(prev => ({ ...prev, hostel: value, roomNumber: "" }));
      loadRooms(value);
    }

    // Auto-fill student details when student is selected
    if (name === 'studentName') {
      const selectedStudent = students.find(student => student.name === value);
      if (selectedStudent) {
        setForm(prev => ({
          ...prev,
          studentName: value,
          rollNumber: selectedStudent.rollNumber || "",
          hostel: selectedStudent.hostel?._id || "",
          roomNumber: selectedStudent.roomNumber || ""
        }));
        if (selectedStudent.hostel?._id) {
          loadRooms(selectedStudent.hostel._id);
        }
      }
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await logVisitor(form);
      setForm({ 
        studentName: "", 
        rollNumber: "", 
        hostel: "",
        roomNumber: "",
        visitorName: "", 
        relation: "", 
        inTime: "", 
        outTime: "" 
      });
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error logging visitor:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label><i className="bi bi-person me-2"></i>Student Name</Form.Label>
            {studentLoading ? (
              <div className="text-center">
                <span className="spinner-border spinner-border-sm me-2"></span>
                Loading students...
              </div>
            ) : (
              <Form.Select
                name="studentName"
                value={form.studentName}
                onChange={handleChange}
                required
              >
                <option value="">Select Student</option>
                {students.map(student => (
                  <option key={student._id} value={student.name}>
                    {student.name} - {student.rollNumber}
                  </option>
                ))}
              </Form.Select>
            )}
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label><i className="bi bi-card-text me-2"></i>Roll Number</Form.Label>
            <Form.Control
              name="rollNumber"
              value={form.rollNumber}
              onChange={handleChange}
              placeholder="Student roll number"
              required
              readOnly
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
            <Form.Label><i className="bi bi-door-open me-2"></i>Room Number</Form.Label>
            {roomLoading ? (
              <div className="text-center">
                <span className="spinner-border spinner-border-sm me-2"></span>
                Loading rooms...
              </div>
            ) : (
              <Form.Select
                name="roomNumber"
                value={form.roomNumber}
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
            <Form.Label><i className="bi bi-person-badge me-2"></i>Visitor Name</Form.Label>
            <Form.Control
              name="visitorName"
              placeholder="Enter visitor name"
              value={form.visitorName}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label><i className="bi bi-people me-2"></i>Relation</Form.Label>
            <Form.Control
              name="relation"
              placeholder="Enter relation (e.g., Parent, Sibling, Friend)"
              value={form.relation}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label><i className="bi bi-clock me-2"></i>In Time</Form.Label>
            <Form.Control
              name="inTime"
              type="time"
              value={form.inTime}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label><i className="bi bi-clock-history me-2"></i>Out Time (Optional)</Form.Label>
            <Form.Control
              name="outTime"
              type="time"
              value={form.outTime}
              onChange={handleChange}
            />
          </Form.Group>
        </Col>
      </Row>
      <div className="d-flex justify-content-end">
        <Button 
          variant="primary" 
          type="submit" 
          disabled={loading}
          style={{ backgroundColor: '#2563eb', borderColor: '#2563eb' }}
        >
          {loading ? (
            <>
              <Spinner animation="border" size="sm" className="me-2" />
              Logging Visitor...
            </>
          ) : (
            <>
              <i className="bi bi-person-plus me-2"></i>
              Log Visitor
            </>
          )}
        </Button>
      </div>
    </Form>
  );
}

export default VisitorForm;