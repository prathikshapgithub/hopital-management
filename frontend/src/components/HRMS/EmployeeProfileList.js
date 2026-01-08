import React, { useEffect, useState } from "react";
import { fetchEmployees, deleteEmployee } from "../../apis/hrmsApi";
// ... existing code ...
import { Table, Button, Spinner, Form, InputGroup, Badge } from "react-bootstrap"; // Import Form, InputGroup, Badge

function EmployeeProfileList({ refresh }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // New state for search term

  const loadEmployees = () => {
    setLoading(true);
    fetchEmployees()
      .then(res => {
        setEmployees(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setEmployees([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadEmployees();
  }, [refresh]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteEmployee(id);
      loadEmployees();
    } catch (error) {
      // handle error
    } finally {
      setDeleteLoading(null);
    }
  };

  // Filter employees based on search term
  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Helper function to get badge variant for department
  const getDepartmentBadgeVariant = (department) => {
    switch (department.toLowerCase()) {
      case 'engineering': return 'primary';
      case 'marketing': return 'success';
      case 'hr': return 'info'; // 'info' is a light blue
      case 'sales': return 'warning';
      default: return 'secondary';
    }
  };

  return (
    <div className="shadow-sm rounded-lg" style={{ backgroundColor: "#fff", borderRadius: "10px", border: "1px solid rgba(0,0,0,0.1)" }}>
      {/* Green header bar */}
      <div className="p-3 d-flex justify-content-between align-items-center" style={{ backgroundColor: '#28a745', color: '#fff', borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }}>
        <div>
          <h5 className="mb-0"><i className="bi bi-people me-2"></i>Employee Directory</h5>
          <p className="mb-0" style={{ fontSize: '0.875rem' }}>View and manage all team members</p>
        </div>
        <Badge bg="light" text="dark" className="px-3 py-2 rounded-pill fw-normal">
          {filteredEmployees.length} employees
        </Badge>
      </div>

      {/* Search Bar */}
      <div className="p-3">
        <InputGroup style={{ maxWidth: '300px' }}>
          <InputGroup.Text className="bg-transparent border-end-0"><i className="bi bi-search"></i></InputGroup.Text>
          <Form.Control
            placeholder="Search employees..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border-start-0"
          />
        </InputGroup>
      </div>

      {/* Employee List Table */}
      <div className="table-responsive"> {/* Added table-responsive for better mobile view */}
        <Table hover className="mb-0">
          <thead style={{ backgroundColor: "#f8f9fa" }}> {/* Light grey header background */}
            <tr>
              <th scope="col" style={{ color: "#555" }}>#</th>
              <th scope="col" style={{ color: "#555" }}>Name</th>
              <th scope="col" style={{ color: "#555" }}>Email</th>
              <th scope="col" style={{ color: "#555" }}>Phone</th>
              <th scope="col" style={{ color: "#555" }}>Department</th>
              <th scope="col" style={{ color: "#555" }}>Role</th>
              <th scope="col" style={{ color: "#555" }}>Joining Date</th>
              <th scope="col" style={{ color: "#555" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="text-center py-4">
                  <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </Spinner>
                </td>
              </tr>
            ) : filteredEmployees.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center py-4 text-muted">
                  {searchTerm ? "No matching employees found." : "No employees added yet."}
                </td>
              </tr>
            ) : (
              filteredEmployees.map((emp, idx) => (
                <tr key={emp._id}>
                  <td style={{ color: "#555" }}>{idx + 1}</td>
                  <td style={{ color: "#333", fontWeight: "500" }}>{emp.name}</td>
                  <td style={{ color: "#555" }}>{emp.email}</td>
                  <td style={{ color: "#555" }}>{emp.phone}</td>
                  <td>
                    <Badge bg={getDepartmentBadgeVariant(emp.department)} className="text-capitalize">
                      {emp.department}
                    </Badge>
                  </td>
                  <td style={{ color: "#555" }}>{emp.role}</td>
                  <td style={{ color: "#555" }}>{emp.joiningDate}</td>
                  <td>
                    <Button variant="outline-primary" size="sm" className="me-2">
                      <i className="bi bi-pencil-square"></i> {/* Edit icon */}
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDelete(emp._id)}
                      disabled={deleteLoading === emp._id}
                    >
                      {deleteLoading === emp._id ? <Spinner size="sm" /> : <i className="bi bi-trash"></i>} {/* Delete icon */}
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>
    </div>
  );
}

export default EmployeeProfileList;