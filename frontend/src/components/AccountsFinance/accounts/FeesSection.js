import React, { useState } from "react";
import { Button } from "react-bootstrap";
import FeesList from "./FeesList";
import CreateFeeStructureModal from "./modals/CreateFeeStructureModal";

function FeesSection() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [refresh, setRefresh] = useState(false);

  const handleSuccess = () => {
    setShowCreateModal(false);
    setRefresh(r => !r);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Fee Management</h3>
        <Button 
          variant="primary" 
          onClick={() => setShowCreateModal(true)}
          style={{ display: showCreateModal ? "none" : "block" }}
        >
          Create Fee Structure
        </Button>
      </div>

      {/* Create Fee Structure Form */}
      {showCreateModal && (
        <div
          style={{
            background: "#eff6ff",
            borderRadius: 10,
            padding: "1.5rem",
            marginBottom: "2rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            border: "1px solid #bfdbfe"
          }}
        >
          <div style={{ fontWeight: 600, fontSize: "1.2rem", color: "#2563eb", marginBottom: "1rem" }}>
            Create New Fee Structure
          </div>
          <CreateFeeStructureModal
            show={showCreateModal}
            onHide={() => setShowCreateModal(false)}
            onSuccess={handleSuccess}
            inline={true}
          />
        </div>
      )}

      <FeesList key={refresh} onRefresh={() => setRefresh(r => !r)} />
    </div>
  );
}

export default FeesSection;