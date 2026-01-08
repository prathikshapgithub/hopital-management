import React, { useState } from "react";
import VendorForm from "./VendorForm";
import VendorList from "./VendorList";

function VendorSection() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <VendorForm onSuccess={() => setRefresh(r => !r)} />
      <VendorList refresh={refresh} />
    </div>
  );
}

export default VendorSection;