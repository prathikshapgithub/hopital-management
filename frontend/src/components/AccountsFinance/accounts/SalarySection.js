import React, { useState } from "react";
import SalaryForm from "./SalaryForm";
import SalaryList from "./SalaryList";

function SalarySection() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <SalaryForm onSuccess={() => setRefresh(r => !r)} />
      <SalaryList refresh={refresh} />
    </div>
  );
}

export default SalarySection;