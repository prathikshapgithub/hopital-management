import React, { useState } from "react";
import PayrollForm from "./PayrollForm";
import PayrollList from "./PayrollList";
import { Card } from "react-bootstrap";

function PayrollSection() {
  const [refresh, setRefresh] = useState(false);

  // Dummy data for Total Records - replace with actual fetched data
  const totalRecordsCount = 2;

  return (
    <div className="p-4">
      {/* Combined Header Box for Payroll Generation */}
      <Card className="mb-4 shadow-sm" style={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '0.5rem' }}>
        <Card.Body className="d-flex justify-content-between align-items-center">
          <div>
            <h3 className="mb-1">Payroll Generation</h3>
            <p className="text-muted mb-0">Generate and manage employee payroll</p>
          </div>
          {/* Total Records Section - aligned to the right within the same card body */}
          <div className="d-flex align-items-center">
            {/* Div for the icon's background only */}
            <div
              className="d-flex align-items-center justify-content-center me-3"
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '0.5rem',
                backgroundColor: '#e3f2fd', // Light blue background
                border: '1px solid #bbdefb' // Light blue border
              }}
            >
              <i className="bi bi-currency-dollar fs-3" style={{ color: '#2196f3' }}></i> {/* Dollar icon */}
            </div>
            <div>
              <div className="text-muted small">Total Records</div>
              <div className="fs-5 fw-bold">{totalRecordsCount}</div>
            </div>
          </div>
        </Card.Body>
      </Card>

      {/* Payroll Form (PayrollForm) */}
      <PayrollForm onSuccess={() => setRefresh(r => !r)} />

      {/* Payroll List (PayrollList) */}
      <PayrollList refresh={refresh} />
    </div>
  );
}

export default PayrollSection;