import React, { useState } from "react";
import ComplaintForm from "./ComplaintForm";
import ComplaintList from "./ComplaintList";
import { Container, Card } from "react-bootstrap";

function ComplaintPage({ studentId, hostelId }) {
  const [refresh, setRefresh] = useState(false);

  return (
    <Container fluid>
      <Card className="shadow-sm mb-4 mx-3 my-3">
        <Card.Header className="bg-primary text-white">
          <h4 className="mb-0">Complaint Management</h4>
        </Card.Header>
        <Card.Body>
          <ComplaintForm studentId={studentId} hostelId={hostelId} onSuccess={() => setRefresh(r => !r)} />
          <ComplaintList key={refresh} />
        </Card.Body>
      </Card>
    </Container>
  );
}

export default ComplaintPage;