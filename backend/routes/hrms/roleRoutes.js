import { Router } from "express";
import {
  addRole,
  getAllRoles,
  deleteRole
} from "../../controllers/hrms/RoleController.js";

const router = Router();

router.post("/", addRole);
router.get("/", getAllRoles);
router.delete("/:id", deleteRole);

export default router;