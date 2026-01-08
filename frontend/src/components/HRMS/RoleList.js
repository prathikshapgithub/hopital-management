import React, { useEffect, useState } from "react";
import { fetchRoles, deleteRole } from "../../apis/hrmsApi";
import { Table, Button, Spinner } from "react-bootstrap";

function RoleList({ refresh }) {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadRoles = () => {
    setLoading(true);
    fetchRoles()
      .then(res => {
        setRoles(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setRoles([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadRoles();
  }, [refresh]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteRole(id);
      loadRoles();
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
          <th>Role</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {roles.map((role, idx) => (
          <tr key={role._id}>
            <td>{idx + 1}</td>
            <td>{role.name}</td>
            <td>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(role._id)}
                disabled={deleteLoading === role._id}
              >
                {deleteLoading === role._id ? <Spinner size="sm" /> : "Delete"}
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default RoleList;