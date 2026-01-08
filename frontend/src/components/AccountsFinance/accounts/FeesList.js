import React, { useState, useEffect } from 'react';
import { Table, Button, Badge, Spinner } from 'react-bootstrap';
import { getAllFeeRecords } from '../../../apis/accountsApi';
import FeeDetailsModal from './modals/FeeDetailsModal';

function FeesList({ onRefresh }) {
  const [feeRecords, setFeeRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFee, setSelectedFee] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    fetchFeeRecords();
  }, []);

  const fetchFeeRecords = async () => {
    try {
      setLoading(true);
      const response = await getAllFeeRecords();
      setFeeRecords(response.data);
    } catch (error) {
      console.error("Error fetching fee records:", error);
      setFeeRecords([]);
    } finally {
      setLoading(false);
    }
  };

  const handleShowDetails = (fee) => {
    setSelectedFee(fee);
    setShowDetailsModal(true);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Paid': return <Badge bg="success">Paid</Badge>;
      case 'Partially Paid': return <Badge bg="info">Partially Paid</Badge>;
      case 'Overdue': return <Badge bg="danger">Overdue</Badge>;
      default: return <Badge bg="warning">Pending</Badge>;
    }
  };

  if (loading) {
    return (
      <div className="text-center">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <>
      <Table striped hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Department</th>
            <th>Academic Year</th>
            <th>Fee Components</th>
            <th>Installments</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {feeRecords.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center text-muted">
                No fee structures found. Create your first fee structure to get started.
              </td>
            </tr>
          ) : (
            feeRecords.map((fee, idx) => (
              <tr key={fee._id}>
                <td>{idx + 1}</td>
                <td>
                  <span className="badge bg-secondary">{fee.department?.name || '-'}</span>
                </td>
                <td>{fee.academicYear}</td>
                <td>
                  {Object.entries(fee.feeStructure).map(([key, value]) => value > 0 && (
                    <div key={key}><b>{key.charAt(0).toUpperCase() + key.slice(1)}:</b> ₹{value.toLocaleString()}</div>
                  ))}
                </td>
                <td>
                  {fee.installments && fee.installments.length > 0 ? (
                    <ul className="mb-0 ps-3">
                      {fee.installments.map(inst => (
                        <li key={inst._id || inst.installmentName}>
                          <b>{inst.installmentName}:</b> ₹{inst.amount.toLocaleString()} ({new Date(inst.dueDate).toLocaleDateString()})
                        </li>
                      ))}
                    </ul>
                  ) : '-'}
                </td>
                <td>
                  <Button variant="primary" size="sm">Edit</Button>{' '}
                  <Button variant="danger" size="sm">Delete</Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {selectedFee && (
        <FeeDetailsModal
          show={showDetailsModal}
          onHide={() => setShowDetailsModal(false)}
          fee={selectedFee}
        />
      )}
    </>
  );
}

export default FeesList;