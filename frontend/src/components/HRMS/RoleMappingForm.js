import React, { useState, useEffect } from "react";
import { mapEmployeeRoleDept, fetchEmployees, fetchDepartments, fetchRoles } from "../../apis/hrmsApi";
import { Form, Button, Card } from "react-bootstrap";

function RoleMappingForm({ onSuccess }) {
  const [form, setForm] = useState({
    employee: "",
    department: "",
    role: ""
  });
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    fetchEmployees().then(res => setEmployees(res.data || []));
    fetchDepartments().then(res => setDepartments(res.data || []));
    fetchRoles().then(res => setRoles(res.data || []));
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await mapEmployeeRoleDept(form);
      setForm({ employee: "", department: "", role: "" });
      if (onSuccess) onSuccess();
    } catch (error) {}
    setLoading(false);
  };

  return (
    <Card className="mb-3">
      <Card.Body>
        <Form onSubmit={handleSubmit}>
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
            <Form.Label>Department</Form.Label>
            <Form.Select name="department" value={form.department} onChange={handleChange} required>
              <option value="">Select Department</option>
              {departments.map(dept => (
                <option key={dept._id} value={dept._id}>{dept.name}</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group>
            <Form.Label>Role</Form.Label>
            <Form.Select name="role" value={form.role} onChange={handleChange} required>
              <option value="">Select Role</option>
              {roles.map(role => (
                <option key={role._id} value={role._id}>{role.name}</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Button type="submit" disabled={loading} className="mt-2">
            {loading ? "Mapping..." : "Map Role & Department"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default RoleMappingForm;