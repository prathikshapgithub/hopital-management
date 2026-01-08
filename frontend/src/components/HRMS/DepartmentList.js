import React, { useEffect, useState } from "react";
import { fetchDepartments, deleteDepartment } from "../../apis/hrmsApi";
import { Table, Button, Spinner } from "react-bootstrap";

function DepartmentList({ refresh }) {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadDepartments = () => {
    setLoading(true);
    fetchDepartments()
      .then(res => {
        setDepartments(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setDepartments([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadDepartments();
  }, [refresh]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteDepartment(id);
      loadDepartments();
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
          <th>Department</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {departments.map((dept, idx) => (
          <tr key={dept._id}>
            <td>{idx + 1}</td>
            <td>{dept.name}</td>
            <td>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(dept._id)}
                disabled={deleteLoading === dept._id}
              >
                {deleteLoading === dept._id ? <Spinner size="sm" /> : "Delete"}
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default DepartmentList;