import Role from "../../models/hrms/Role.js";

export async function addRole(req, res) {
  try {
    const role = new Role(req.body);
    await role.save();
    res.status(201).json(role);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function getAllRoles(req, res) {
  try {
    const roles = await Role.find();
    res.json(roles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function deleteRole(req, res) {
  try {
    const { id } = req.params;
    await Role.findByIdAndDelete(id);
    res.json({ message: "Role deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}