import React, { useEffect, useState } from "react";
import { fetchLedgers, deleteLedger } from "../../../apis/accountsApi";
import { Table, Button, Spinner } from "react-bootstrap";

function LedgerList({ refresh }) {
  const [ledgers, setLedgers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadLedgers = () => {
    setLoading(true);
    fetchLedgers()
      .then(res => {
        setLedgers(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setLedgers([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadLedgers();
  }, [refresh]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteLedger(id);
      loadLedgers();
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
          <th>Type</th>
          <th>Description</th>
          <th>Amount</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {ledgers.map((ledger, idx) => (
          <tr key={ledger._id}>
            <td>{idx + 1}</td>
            <td>{ledger.entryType}</td>
            <td>{ledger.description}</td>
            <td>{ledger.amount}</td>
            <td>{ledger.date}</td>
            <td>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(ledger._id)}
                disabled={deleteLoading === ledger._id}
              >
                {deleteLoading === ledger._id ? <Spinner size="sm" /> : "Delete"}
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default LedgerList;