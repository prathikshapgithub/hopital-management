import React, { useState } from "react";
import VisitorForm from "./VisitorForm";
import VisitorList from "./VisitorList";
import { Container, Card } from "react-bootstrap";

function VisitorPage({ studentId }) {
  const [refresh, setRefresh] = useState(false);

  return (
    <Container fluid>
      <Card className="shadow-sm mb-4 mx-3 my-3">
        <Card.Header className="bg-primary text-white">
          <h4 className="mb-0">Visitor Management</h4>
        </Card.Header>
        <Card.Body>
          <VisitorForm studentId={studentId} onSuccess={() => setRefresh(r => !r)} />
          <VisitorList studentId={studentId} key={refresh} />
        </Card.Body>
      </Card>
    </Container>
  );
}

export default VisitorPage;