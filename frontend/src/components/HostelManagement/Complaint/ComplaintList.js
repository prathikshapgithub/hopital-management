import React, { useEffect, useState } from "react";
import { fetchComplaints, updateComplaintStatus } from "../../../apis/hostelApi";
import { Table, Button, Form, InputGroup, Spinner, Badge } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

function ComplaintList() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusLoading, setStatusLoading] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setLoading(true);
    fetchComplaints()
      .then(res => {
        setComplaints(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setComplaints([]);
        setLoading(false);
      });
  }, []);

  const handleStatus = async (id, status) => {
    setStatusLoading(id);
    try {
      await updateComplaintStatus(id, status);
      setComplaints(complaints =>
        complaints.map(c => c._id === id ? { ...c, status } : c)
      );
    } catch (error) {
      console.error("Error updating complaint status:", error);
    } finally {
      setStatusLoading(null);
    }
  };

  // Filter complaints based on search term
  const filteredComplaints = complaints.filter(complaint => 
    complaint.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    complaint.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    complaint.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch(status) {
      case "resolved":
        return <Badge bg="success">Resolved</Badge>;
      case "in progress":
        return <Badge bg="info">In Progress</Badge>;
      default:
        return <Badge bg="warning">Pending</Badge>;
    }
  };

  return (
    <div className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>Complaints List</h5>
        <InputGroup className="w-50">
          <InputGroup.Text>
            <FaSearch />
          </InputGroup.Text>
          <Form.Control
            placeholder="Search complaints..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </InputGroup>
      </div>

      {loading ? (
        <div className="text-center p-4">
          <Spinner animation="border" />
          <p className="mt-2">Loading complaints...</p>
        </div>
      ) : filteredComplaints.length === 0 ? (
        <div className="text-center p-4">
          <p className="text-muted">
            {searchTerm ? "No matching complaints found" : "No complaints submitted yet"}
          </p>
        </div>
      ) : (
        <Table striped hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Student</th>
              <th>Hostel</th>
              <th>Type</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredComplaints.map((complaint, index) => (
              <tr key={complaint._id}>
                <td>{index + 1}</td>
                <td>{complaint.student?.name || "Unknown Student"}</td>
                <td>{complaint.hostel?.name || "Unknown Hostel"}</td>
                <td>
                  <Badge bg="secondary">{complaint.type}</Badge>
                </td>
                <td>{complaint.description}</td>
                <td>{getStatusBadge(complaint.status)}</td>
                <td>
                  {complaint.status !== "resolved" && (
                    <div className="d-flex gap-2">
                      {complaint.status !== "in progress" && (
                        <Button
                          variant="outline-info"
                          size="sm"
                          onClick={() => handleStatus(complaint._id, "in progress")}
                          disabled={statusLoading === complaint._id}
                        >
                          {statusLoading === complaint._id ? (
                            <Spinner animation="border" size="sm" />
                          ) : (
                            "In Progress"
                          )}
                        </Button>
                      )}
                      <Button
                        variant="outline-success"
                        size="sm"
                        onClick={() => handleStatus(complaint._id, "resolved")}
                        disabled={statusLoading === complaint._id}
                      >
                        {statusLoading === complaint._id ? (
                          <Spinner animation="border" size="sm" />
                        ) : (
                          "Resolve"
                        )}
                      </Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default ComplaintList;