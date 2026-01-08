import React, { useEffect, useState } from "react";
import { fetchRooms, deleteRoom } from "../../../apis/hostelApi";
import { Table, Button, Form, InputGroup, Spinner, Badge } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

function RoomList() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const loadRooms = () => {
    setLoading(true);
    fetchRooms()
      .then(res => {
        setRooms(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setRooms([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteRoom(id);
      loadRooms();
    } catch (error) {
      console.error("Error deleting room:", error);
    } finally {
      setDeleteLoading(null);
    }
  };

  // Filter rooms based on search term
  const filteredRooms = rooms.filter(room => 
    room.roomNumber.toString().includes(searchTerm) ||
    (room.hostel?.name || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>Rooms List</h5>
        <InputGroup className="w-50">
          <InputGroup.Text>
            <FaSearch />
          </InputGroup.Text>
          <Form.Control
            placeholder="Search rooms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </InputGroup>
      </div>

      {loading ? (
        <div className="text-center p-4">
          <Spinner animation="border" />
          <p className="mt-2">Loading rooms...</p>
        </div>
      ) : filteredRooms.length === 0 ? (
        <div className="text-center p-4">
          <p className="text-muted">
            {searchTerm ? "No matching rooms found" : "No rooms added yet"}
          </p>
        </div>
      ) : (
        <Table striped hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Hostel</th>
              <th>Room Number</th>
              <th>Type</th>
              <th>Capacity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRooms.map((room, index) => (
              <tr key={room._id}>
                <td>{index + 1}</td>
                <td>{room.hostel?.name || "Unknown Hostel"}</td>
                <td>{room.roomNumber}</td>
                <td>
                  <Badge bg="info">{room.type}</Badge>
                </td>
                <td>{room.capacity}</td>
                <td>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDelete(room._id)}
                    disabled={deleteLoading === room._id}
                  >
                    {deleteLoading === room._id ? (
                      <>
                        <Spinner animation="border" size="sm" className="me-1" />
                        Deleting...
                      </>
                    ) : (
                      "Delete"
                    )}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default RoomList;