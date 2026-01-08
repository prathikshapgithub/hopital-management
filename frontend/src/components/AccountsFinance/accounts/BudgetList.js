import React, { useEffect, useState } from "react";
import { fetchBudgets, deleteBudget } from "../../../apis/accountsApi";
import { Table, Button, Spinner } from "react-bootstrap";

function BudgetList({ refresh }) {
  const [budgets, setBudgets] = useState([]);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadBudgets = () => {
    fetchBudgets()
      .then(res => {
        setBudgets(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => {
        setBudgets([]);
      });
  };

  useEffect(() => {
    loadBudgets();
  }, [refresh]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteBudget(id);
      loadBudgets();
    } catch (error) {
      // handle error
    } finally {
      setDeleteLoading(null);
    }
  };

  return (
    <>
      <Table striped hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Department</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {budgets.map((budget, idx) => (
            <tr key={budget._id}>
              <td>{idx + 1}</td>
              <td>{budget.department?.name || '-'}</td>
              <td>{budget.amount}</td>
              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(budget._id)}
                  disabled={deleteLoading === budget._id}
                >
                  {deleteLoading === budget._id ? <Spinner size="sm" /> : "Delete"}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}

export default BudgetList;