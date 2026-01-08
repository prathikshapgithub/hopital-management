import React, { useEffect, useState } from "react";
import { fetchEmployeeAttendance, deleteEmployeeAttendance } from "../../apis/hrmsApi";
import { Table, Button, Spinner, Form, InputGroup, Badge } from "react-bootstrap";

function EmployeeAttendanceList({ refresh }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const loadRecords = () => {
    setLoading(true);
    fetchEmployeeAttendance()
      .then(res => {
        setRecords(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setRecords([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadRecords();
  }, [refresh]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteEmployeeAttendance(id);
      loadRecords();
    } catch (error) {
      // handle error
    } finally {
      setDeleteLoading(null);
    }
  };

  const filteredRecords = records.filter(record =>
    record.employee.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.method.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadgeVariant = (status) => {
    switch (status.toLowerCase()) {
      case 'present': return 'success';
      case 'absent': return 'danger';
      case 'late': return 'warning text-dark';
      default: return 'secondary';
    }
  };

  return (
    <div className="shadow-sm rounded-lg mt-4" style={{ backgroundColor: "#fff", borderRadius: "10px", border: "1px solid rgba(0,0,0,0.1)" }}>
      <div className="p-3 d-flex justify-content-between align-items-center" style={{ backgroundColor: '#6f42c1', color: '#fff', borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }}>
        <div>
          <h5 className="mb-0"><i className="bi bi-people me-2"></i>Attendance Records</h5>
          <p className="mb-0" style={{ fontSize: '0.875rem' }}>View all attendance records</p>
        </div>
        <Badge bg="light" text="dark" className="px-3 py-2 rounded-pill fw-normal">
          {filteredRecords.length} records
        </Badge>
      </div>

      <div className="p-3">
        <InputGroup style={{ maxWidth: '300px' }}>
          <InputGroup.Text className="bg-transparent border-end-0"><i className="bi bi-search"></i></InputGroup.Text>
          <Form.Control
            placeholder="Search records..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border-start-0"
          />
        </InputGroup>
      </div>

      <div className="table-responsive">
        <Table hover className="mb-0">
          <thead style={{ backgroundColor: "#f8f9fa" }}>
            <tr>
              <th scope="col" style={{ color: "#555" }}>#</th>
              <th scope="col" style={{ color: "#555" }}>Employee</th>
              <th scope="col" style={{ color: "#555" }}>Date</th>
              <th scope="col" style={{ color: "#555" }}>Status</th>
              <th scope="col" style={{ color: "#555" }}>Method</th>
              <th scope="col" style={{ color: "#555" }}>Check In</th>
              <th scope="col" style={{ color: "#555" }}>Check Out</th>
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
            ) : filteredRecords.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center py-4 text-muted">
                  {searchTerm ? "No matching records found." : "No attendance records yet."}
                </td>
              </tr>
            ) : (
              filteredRecords.map((rec, idx) => (
                <tr key={rec._id}>
                  <td style={{ color: "#555" }}>{idx + 1}</td>
                  <td style={{ color: "#333", fontWeight: "500" }}>{rec.employee}</td>
                  <td style={{ color: "#555" }}>{rec.date}</td>
                  <td>
                    <Badge bg={getStatusBadgeVariant(rec.status)} className="text-capitalize">
                      {rec.status}
                    </Badge>
                  </td>
                  <td style={{ color: "#555" }}>{rec.method}</td>
                  <td style={{ color: "#555" }}>{rec.checkIn || "-"}</td>
                  <td style={{ color: "#555" }}>{rec.checkOut || "-"}</td>
                  <td>
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      onClick={() => handleDelete(rec._id)}
                      disabled={deleteLoading === rec._id}
                    >
                      {deleteLoading === rec._id ? <Spinner size="sm" /> : <i className="bi bi-clock"></i>}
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

export default EmployeeAttendanceList;