import React, { useEffect, useState } from "react";
import { fetchPayrolls, deletePayroll } from "../../apis/hrmsApi";
import { Table, Button, Spinner } from "react-bootstrap";

function PayrollList({ refresh }) {
  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const loadPayrolls = () => {
    setLoading(true);
    fetchPayrolls()
      .then(res => {
        setPayrolls(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setPayrolls([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadPayrolls();
  }, [refresh]);

  const handleDelete = async (id) => {
    setDeleteLoading(id);
    try {
      await deletePayroll(id);
      loadPayrolls();
    } catch (error) {
      // handle error
    } finally {
      setDeleteLoading(null);
    }
  };

  return (
    <div className="shadow-sm rounded-lg mt-4" style={{ backgroundColor: "#fff", borderRadius: "10px", border: "1px solid rgba(0,0,0,0.1)" }}>
      <div className="p-3 d-flex justify-content-between align-items-center" style={{ backgroundColor: '#007bff', color: '#fff', borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }}>
        <div>
          <h5 className="mb-0"><i className="bi bi-file-earmark-bar-graph me-2"></i>Payroll Records</h5>
          <p className="mb-0" style={{ fontSize: '0.875rem' }}>View and manage generated payroll records</p>
        </div>
        <Button variant="light" className="px-3 py-2 d-flex align-items-center rounded-pill">
          <i className="bi bi-download me-2"></i> Export
        </Button>
      </div>

      <div className="table-responsive">
        <Table hover className="mb-0">
          <thead style={{ backgroundColor: "#f8f9fa" }}>
            <tr>
              <th scope="col" style={{ color: "#555" }}>#</th>
              <th scope="col" style={{ color: "#555" }}>Employee</th>
              <th scope="col" style={{ color: "#555" }}>Month</th>
              <th scope="col" style={{ color: "#555" }}>Year</th>
              <th scope="col" style={{ color: "#555" }}>Basic Salary</th>
              <th scope="col" style={{ color: "#555" }}>Allowances</th>
              <th scope="col" style={{ color: "#555" }}>Deductions</th>
              <th scope="col" style={{ color: "#555" }}>Net Pay</th>
              <th scope="col" style={{ color: "#555" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="9" className="text-center py-4">
                  <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </Spinner>
                </td>
              </tr>
            ) : payrolls.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-center py-4 text-muted">No payroll records found.</td>
              </tr>
            ) : (
              payrolls.map((pay, idx) => (
                <tr key={pay._id}>
                  <td style={{ color: "#555" }}>{idx + 1}</td>
                  <td style={{ color: "#333", fontWeight: "500" }}>{pay.employee}</td>
                  <td style={{ color: "#555" }}>{pay.month}</td>
                  <td style={{ color: "#555" }}>{pay.year}</td>
                  <td style={{ color: "#555" }}>₹{pay.basic}</td>
                  <td style={{ color: "#555" }}>₹{pay.allowances}</td>
                  <td style={{ color: "#555" }}>₹{pay.deductions}</td>
                  <td style={{ color: "#28a745", fontWeight: "bold" }}>₹{pay.netPay}</td>
                  <td>
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      onClick={() => console.log('Download payroll for:', pay._id)}
                    >
                      <i className="bi bi-download"></i>
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>
    </div>
  );
}

export default PayrollList;