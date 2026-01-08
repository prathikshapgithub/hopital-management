import React, { useState } from "react";
import BudgetForm from "./BudgetForm";
import BudgetList from "./BudgetList";

function BudgetSection() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <BudgetForm onSuccess={() => setRefresh(r => !r)} />
      <BudgetList refresh={refresh} />
    </div>
  );
}

export default BudgetSection;