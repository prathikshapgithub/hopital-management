import React, { useEffect, useState } from "react";
import { fetchVendors, deleteVendorPayment } from "../../../apis/accountsApi";
import { Table, Button, Spinner } from "react-bootstrap";

function VendorList({ refresh }) {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadVendors = () => {
    setLoading(true);
    fetchVendors()
      .then(res => {
        setVendors(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setVendors([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadVendors();
  }, [refresh]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deleteVendorPayment(id);
      loadVendors();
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
          <th>S.No</th>
          <th>Vendor Name</th>
          <th>Amount</th>
          <th>Purpose</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {vendors.map((vendor, idx) => (
          <tr key={vendor._id}>
            <td>{idx + 1}</td>
            <td>{vendor.vendorName}</td>
            <td>{vendor.amount}</td>
            <td>{vendor.purpose}</td>
            <td>{vendor.date}</td>
            <td>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(vendor._id)}
                disabled={deleteLoading === vendor._id}
              >
                {deleteLoading === vendor._id ? <Spinner size="sm" /> : "Delete"}
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default VendorList;