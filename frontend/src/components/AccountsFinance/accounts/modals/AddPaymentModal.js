import React, { useState } from 'react';
import { Modal, Button, Form, Spinner, Row, Col } from 'react-bootstrap';
import { addPayment } from '../../../../apis/accountsApi';

function AddPaymentModal({ show, onHide, fee, onSuccess }) {
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [installmentId, setInstallmentId] = useState('');
  const [loading, setLoading] = useState(false);

  if (!fee) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addPayment(fee._id, {
        amount: Number(amount),
        paymentMethod,
        installmentId: installmentId || undefined
      });
      onSuccess();
      setAmount('');
      setPaymentMethod('Cash');
      setInstallmentId('');
    } catch (error) {
      console.error("Error adding payment:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Add Payment for {fee.student.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="4">Amount Due:</Form.Label>
            <Col sm="8">
              <Form.Control plaintext readOnly defaultValue={`₹${fee.amountDue.toLocaleString()}`} />
            </Col>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Amount</Form.Label>
            <Form.Control 
              type="number" 
              value={amount} 
              onChange={e => setAmount(e.target.value)}
              placeholder="Enter payment amount"
              required 
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Payment Method</Form.Label>
            <Form.Select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
              <option>Cash</option>
              <option>UPI</option>
              <option>Card</option>
              <option>Net Banking</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Apply to Installment (Optional)</Form.Label>
            <Form.Select value={installmentId} onChange={e => setInstallmentId(e.target.value)}>
              <option value="">Select an installment...</option>
              {fee.installments.filter(i => i.status !== 'Paid').map(inst => (
                <option key={inst._id} value={inst._id}>
                  {inst.installmentName} (Due: ₹{(inst.amount - inst.paidAmount).toLocaleString()})
                </option>
              ))}
            </Form.Select>
          </Form.Group>
          <div className="d-flex justify-content-end">
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? <Spinner size="sm"/> : "Submit Payment"}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default AddPaymentModal; 