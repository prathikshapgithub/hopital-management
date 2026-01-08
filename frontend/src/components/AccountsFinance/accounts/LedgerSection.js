import React, { useState } from "react";
import LedgerForm from "./LedgerForm";
import LedgerList from "./LedgerList";

function LedgerSection() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <LedgerForm onSuccess={() => setRefresh(r => !r)} />
      <LedgerList refresh={refresh} />
    </div>
  );
}

export default LedgerSection;