import React, { useState } from "react";
import ContractForm from "./ContractForm";
import ContractList from "./ContractList";

function ContractDocumentSection() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <ContractForm onSuccess={() => setRefresh(r => !r)} />
      <ContractList refresh={refresh} />
    </div>
  );
}

export default ContractDocumentSection;