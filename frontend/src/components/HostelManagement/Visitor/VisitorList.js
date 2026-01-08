import React, { useEffect, useState } from "react";
import { fetchVisitors, updateVisitorOutTime } from "../../../apis/hostelApi";
import { Table, Button, Form, InputGroup, Spinner, Badge } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

function VisitorList({ studentId }) {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [outTimeLoading, setOutTimeLoading] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setLoading(true);
    if (studentId) {
      fetchVisitors(studentId)
        .then(res => {
          setVisitors(Array.isArray(res.data) ? res.data : []);
          setLoading(false);
        })
        .catch(() => {
          setVisitors([]);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [studentId]);

  const handleOutTime = async (id) => {
    setOutTimeLoading(id);
    try {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const outTime = `${hours}:${minutes}`;
      
      await updateVisitorOutTime(id, outTime);
      setVisitors(visitors =>
        visitors.map(v => v._id === id ? { ...v, outTime } : v)
      );
    } catch (error) {
      console.error("Error updating visitor out time:", error);
    } finally {
      setOutTimeLoading(null);
    }
  };

  // Filter visitors based on search term
  const filteredVisitors = visitors.filter(visitor => 
    visitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    visitor.relation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>Visitor Log</h5>
        <InputGroup className="w-50">
          <InputGroup.Text>
            <FaSearch />
          </InputGroup.Text>
          <Form.Control
            placeholder="Search visitors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </InputGroup>
      </div>

      {loading ? (
        <div className="text-center p-4">
          <Spinner animation="border" />
          <p className="mt-2">Loading visitors...</p>
        </div>
      ) : filteredVisitors.length === 0 ? (
        <div className="text-center p-4">
          <p className="text-muted">
            {searchTerm ? "No matching visitors found" : "No visitors logged yet"}
          </p>
        </div>
      ) : (
        <Table striped hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Relation</th>
              <th>In Time</th>
              <th>Out Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredVisitors.map((visitor, index) => (
              <tr key={visitor._id}>
                <td>{index + 1}</td>
                <td>{visitor.name}</td>
                <td>{visitor.relation}</td>
                <td>{visitor.inTime}</td>
                <td>
                  {visitor.outTime ? (
                    visitor.outTime
                  ) : (
                    <Badge bg="warning">Still Inside</Badge>
                  )}
                </td>
                <td>
                  {!visitor.outTime && (
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => handleOutTime(visitor._id)}
                      disabled={outTimeLoading === visitor._id}
                    >
                      {outTimeLoading === visitor._id ? (
                        <Spinner animation="border" size="sm" />
                      ) : (
                        "Set Out Time"
                      )}
                    </Button>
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

export default VisitorList;