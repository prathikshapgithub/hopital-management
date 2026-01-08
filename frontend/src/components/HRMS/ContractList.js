import React, { useEffect, useState } from "react";
import { fetchContracts, deleteContract } from "../../apis/hrmsApi";
import { Table, Button, Spinner } from "react-bootstrap";

function ContractList({ refresh }) {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadContracts = () => {
    setLoading(true);
    fetchContracts()
      .then(res => {
        setContracts(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setContracts([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadContracts();
  }, [refresh]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteContract(id);
      loadContracts();
    } catch (error) {
      // handle error
    } finally {
      setDeleteLoading(null);
    }
  };

  return (
    <Table striped hover responsive>
      <thead>
        <tr>
          <th>#</th>
          <th>Employee</th>
          <th>Type</th>
          <th>Start</th>
          <th>End</th>
          <th>Document</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {contracts.map((c, idx) => (
          <tr key={c._id}>
            <td>{idx + 1}</td>
            <td>{c.employeeName}</td>
            <td>{c.contractType}</td>
            <td>{c.startDate}</td>
            <td>{c.endDate}</td>
            <td>
              <a href={c.documentUrl} target="_blank" rel="noopener noreferrer">View</a>
            </td>
            <td>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(c._id)}
                disabled={deleteLoading === c._id}
              >
                {deleteLoading === c._id ? <Spinner size="sm" /> : "Delete"}
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default ContractList;