import { Router } from "express";
import {
  mapEmployeeRoleDept,
  getAllRoleMappings,
  deleteRoleMapping
} from "../../controllers/hrms/RoleMappingController.js";

const router = Router();

router.post("/", mapEmployeeRoleDept);
router.get("/", getAllRoleMappings);
router.delete("/:id", deleteRoleMapping);

export default router;