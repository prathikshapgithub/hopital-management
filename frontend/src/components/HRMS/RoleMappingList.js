import React, { useEffect, useState } from "react";
import { fetchRoleMappings, deleteRoleMapping } from "../../apis/hrmsApi";
import { Table, Button, Spinner } from "react-bootstrap";

function RoleMappingList({ refresh }) {
  const [mappings, setMappings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadMappings = () => {
    setLoading(true);
    fetchRoleMappings()
      .then(res => {
        setMappings(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setMappings([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadMappings();
  }, [refresh]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteRoleMapping(id);
      loadMappings();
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
          <th>Department</th>
          <th>Role</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {mappings.map((map, idx) => (
          <tr key={map._id}>
            <td>{idx + 1}</td>
            <td>{map.employeeName}</td>
            <td>{map.departmentName}</td>
            <td>{map.roleName}</td>
            <td>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(map._id)}
                disabled={deleteLoading === map._id}
              >
                {deleteLoading === map._id ? <Spinner size="sm" /> : "Delete"}
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default RoleMappingList;