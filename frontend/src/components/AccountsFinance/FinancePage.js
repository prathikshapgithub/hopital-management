import React, { useState } from "react";
import { Card, Row, Col } from "react-bootstrap";
import BudgetPlanningSection from "./finance/BudgetPlanningSection";
import FundAllocationSection from "./finance/FundAllocationSection";
import AuditReportSection from "./finance/AuditReportSection";
import IncomeExpenseSection from "./finance/IncomeExpenseSection";
import ForecastSection from "./finance/ForecastSection";

const sections = [
  { key: "budget", title: "Annual Budget Planning", component: <BudgetPlanningSection /> },
  { key: "fund", title: "Fund Allocations", component: <FundAllocationSection /> },
  { key: "audit", title: "Audit Reports", component: <AuditReportSection /> },
  { key: "income", title: "Income & Expense Reports", component: <IncomeExpenseSection /> },
  { key: "forecast", title: "Forecasting Tools", component: <ForecastSection /> }
];

function FinancePage() {
  const [active, setActive] = useState("budget");

  return (
    <div>
      <h3 className="mb-4">Finance</h3>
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

export default FinancePage;