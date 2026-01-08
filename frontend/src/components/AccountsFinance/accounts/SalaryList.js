import React, { useEffect, useState } from "react";
import { fetchSalaries, deleteSalary } from "../../../apis/accountsApi";
import { Table, Button, Spinner } from "react-bootstrap";

function SalaryList({ refresh }) {
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadSalaries = () => {
    setLoading(true);
    fetchSalaries()
      .then(res => {
        setSalaries(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setSalaries([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadSalaries();
  }, [refresh]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteSalary(id);
      loadSalaries();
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
          <th>Amount</th>
          <th>Month</th>
          <th>Year</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {salaries.map((sal, idx) => (
          <tr key={sal._id}>
            <td>{idx + 1}</td>
            <td>{sal.employee}</td>
            <td>{sal.amount}</td>
            <td>{sal.month}</td>
            <td>{sal.year}</td>
            <td>{sal.date}</td>
            <td>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(sal._id)}
                disabled={deleteLoading === sal._id}
              >
                {deleteLoading === sal._id ? <Spinner size="sm" /> : "Delete"}
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default SalaryList;