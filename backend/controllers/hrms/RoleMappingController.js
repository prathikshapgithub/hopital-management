import RoleMapping from "../../models/hrms/RoleMapping.js";
import Employee from "../../models/hrms/Employee.js";
import Department from "../../models/hrms/Department.js";
import Role from "../../models/hrms/Role.js";

export async function mapEmployeeRoleDept(req, res) {
  try {
    const mapping = new RoleMapping(req.body);
    await mapping.save();
    res.status(201).json(mapping);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function getAllRoleMappings(req, res) {
  try {
    const mappings = await RoleMapping.find()
      .populate("employee", "name")
      .populate("department", "name")
      .populate("role", "name");
    // Format for frontend
    const formatted = mappings.map(m => ({
      _id: m._id,
      employeeName: m.employee?.name,
      departmentName: m.department?.name,
      roleName: m.role?.name
    }));
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function deleteRoleMapping(req, res) {
  try {
    const { id } = req.params;
    await RoleMapping.findByIdAndDelete(id);
    res.json({ message: "Role mapping deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}