import React, { useState } from "react";
import DepartmentForm from "./DepartmentForm";
import DepartmentList from "./DepartmentList";
import RoleForm from "./RoleForm";
import RoleList from "./RoleList";
import RoleMappingForm from "./RoleMappingForm";
import RoleMappingList from "./RoleMappingList";

function RoleDepartmentSection() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <h5>Departments</h5>
      <DepartmentForm onSuccess={() => setRefresh(r => !r)} />
      <DepartmentList refresh={refresh} />

      <h5 className="mt-4">Roles</h5>
      <RoleForm onSuccess={() => setRefresh(r => !r)} />
      <RoleList refresh={refresh} />

      <h5 className="mt-4">Role & Department Mapping</h5>
      <RoleMappingForm onSuccess={() => setRefresh(r => !r)} />
      <RoleMappingList refresh={refresh} />
    </div>
  );
}

export default RoleDepartmentSection;