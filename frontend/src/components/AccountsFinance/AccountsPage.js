import React, { useState } from "react";
import { Card, Row, Col } from "react-bootstrap";
import FeesSection from "./accounts/FeesSection";
import SalarySection from "./accounts/SalarySection";
import BudgetSection from "./accounts/BudgetSection";
import VendorSection from "./accounts/VendorSection";
import LedgerSection from "./accounts/LedgerSection";

const sections = [
  { key: "fees", title: "Fees Structure", component: <FeesSection /> },
  { key: "salary", title: "Staff Salary Disbursement", component: <SalarySection /> },
  { key: "budget", title: "Department-wise Budget Tracking", component: <BudgetSection /> },
  { key: "vendor", title: "Vendor Payments", component: <VendorSection /> },
  { key: "ledger", title: "General Ledger Entries", component: <LedgerSection /> }
];

function AccountsPage() {
  const [active, setActive] = useState("fees");

  return (
    <div>
      <h3 className="mb-4">Accounts</h3>
      <Row className="mb-4">
        {sections.map(sec => (
          <Col md={4} key={sec.key}>
            <Card
              className={`mb-3 shadow-sm ${active === sec.key ? "border-primary" : ""}`}
              style={{ cursor: "pointer" }}
              onClick={() => setActive(sec.key)}
            >
              <Card.Body>
                <Card.Title>{sec.title}</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <div>
        {sections.find(sec => sec.key === active)?.component}
      </div>
    </div>
  );
}

export default AccountsPage;