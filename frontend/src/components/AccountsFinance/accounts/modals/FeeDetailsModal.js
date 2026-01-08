import React from 'react';
import { Modal, Button, Table, Badge, Row, Col } from 'react-bootstrap';

function FeeDetailsModal({ show, onHide, fee }) {
  if (!fee) return null;

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Paid': return <Badge bg="success">Paid</Badge>;
      case 'Partially Paid': return <Badge bg="info">Partially Paid</Badge>;
      case 'Overdue': return <Badge bg="danger">Overdue</Badge>;
      default: return <Badge bg="warning">Pending</Badge>;
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Fee Details for {fee.student.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row className="mb-4">
          <Col md={6}>
            <strong>Student:</strong> {fee.student.name} ({fee.student.rollNumber})<br/>
            <strong>Academic Year:</strong> {fee.academicYear}
          </Col>
          <Col md={6} className="text-end">
            <strong>Status:</strong> {getStatusBadge(fee.status)}<br/>
            <strong>Total Due:</strong> ₹{fee.amountDue.toLocaleString()}
          </Col>
        </Row>
        
        <h5>Fee Breakdown</h5>
        <ul>
          {Object.entries(fee.feeStructure).map(([key, value]) => value > 0 && (
            <li key={key}><strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong> ₹{value.toLocaleString()}</li>
          ))}
          {fee.scholarship?.amount && <li className="text-success"><strong>Scholarship ({fee.scholarship.name}):</strong> -₹{fee.scholarship.amount.toLocaleString()}</li>}
          {fee.lateFee > 0 && <li className="text-danger"><strong>Late Fee:</strong> ₹{fee.lateFee.toLocaleString()}</li>}
        </ul>
        <hr/>
        <h5>Installment Plan</h5>
        <Table striped bordered size="sm">
          <thead><tr><th>Installment</th><th>Due Date</th><th>Amount</th><th>Paid</th><th>Status</th></tr></thead>
          <tbody>
            {fee.installments.map(inst => (
              <tr key={inst._id}>
                <td>{inst.installmentName}</td>
                <td>{new Date(inst.dueDate).toLocaleDateString()}</td>
                <td>₹{inst.amount.toLocaleString()}</td>
                <td>₹{inst.paidAmount.toLocaleString()}</td>
                <td>{getStatusBadge(inst.status)}</td>
              </tr>
            ))}
          </tbody>
        </Table>

        <h5>Payment History</h5>
        <Table striped bordered size="sm">
          <thead><tr><th>Date</th><th>Amount</th><th>Method</th><th>Receipt #</th></tr></thead>
          <tbody>
            {fee.paymentHistory.map(p => (
              <tr key={p._id}>
                <td>{new Date(p.paymentDate).toLocaleDateString()}</td>
                <td>₹{p.amount.toLocaleString()}</td>
                <td>{p.paymentMethod}</td>
                <td>{p.receiptNumber}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default FeeDetailsModal; 