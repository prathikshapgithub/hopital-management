import React, { useState } from "react";
import RoomForm from "./RoomForm";
import RoomList from "./RoomList";
import { Container, Card } from "react-bootstrap";

function RoomPage() {
  const [refresh, setRefresh] = useState(false);

  return (
    <Container fluid>
      <Card className="shadow-sm mb-4 mx-3 my-3">
        <Card.Header className="bg-primary text-white">
          <h4 className="mb-0">Room Management</h4>
        </Card.Header>
        <Card.Body>
          <RoomForm onSuccess={() => setRefresh(r => !r)} />
          <RoomList key={refresh} />
        </Card.Body>
      </Card>
    </Container>
  );
}

export default RoomPage;