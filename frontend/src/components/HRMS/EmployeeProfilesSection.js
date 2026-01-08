import React, { useState } from "react";
import EmployeeProfileForm from "./EmployeeProfileForm";
import EmployeeProfileList from "./EmployeeProfileList";
import { Button, Card } from "react-bootstrap";

function EmployeeProfilesSection() {
  const [refresh, setRefresh] = useState(false);
  const [activeTab, setActiveTab] = useState("add");

  const handleSuccess = () => {
    setRefresh(r => !r);
    setActiveTab("list");
  };

  return (
    <div className="p-4">
      <Card className="mb-4 shadow-sm" style={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '0.5rem' }}>
        <Card.Body className="d-flex justify-content-between align-items-center">
          <div>
            <h3 className="mb-1">Employee Management</h3>
            <p className="text-muted mb-0">Manage your team members and track employee information</p>
          </div>
          <div className="d-flex align-items-center">
            <div
              className="d-flex align-items-center justify-content-center me-3"
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '0.5rem',
                backgroundColor: '#e3f2fd',
                border: '1px solid #bbdefb'
              }}
            >
              <i className="bi bi-people fs-3" style={{ color: '#2196f3' }}></i>
            </div>
            <div>
              <div className="text-muted small">Total Employees</div>
              <div className="fs-4 fw-bold">3</div>
            </div>
          </div>
        </Card.Body>
      </Card>

      <div className="d-flex mb-4">
        <Button
          variant={activeTab === "add" ? "light" : "outline-light"}
          className={`me-2 px-4 py-2 d-flex align-items-center ${activeTab === "add" ? 'text-primary shadow-sm' : 'text-muted'}`}
          onClick={() => setActiveTab("add")}
          style={{
            borderRadius: '0.5rem',
            borderColor: activeTab === "add" ? '#2196f3' : 'transparent',
            backgroundColor: activeTab === "add" ? '#e3f2fd' : 'transparent',
          }}
        >
          <i className="bi bi-person-plus me-2"></i> Add Employee
        </Button>
        <Button
          variant={activeTab === "list" ? "light" : "outline-light"}
          className={`px-4 py-2 d-flex align-items-center ${activeTab === "list" ? 'text-primary shadow-sm' : 'text-muted'}`}
          onClick={() => setActiveTab("list")}
          style={{
            borderRadius: '0.5rem',
            borderColor: activeTab === "list" ? '#2196f3' : 'transparent',
            backgroundColor: activeTab === "list" ? '#e3f2fd' : 'transparent',
          }}
        >
          <i className="bi bi-list-ul me-2"></i> Employee List
        </Button>
      </div>

      {activeTab === "add" ? (
        <EmployeeProfileForm onSuccess={handleSuccess} />
      ) : (
        <EmployeeProfileList refresh={refresh} />
      )}
    </div>
  );
}

export default EmployeeProfilesSection;