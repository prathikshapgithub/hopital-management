import { Router } from "express";
import {
  addDepartment,
  getAllDepartments,
  deleteDepartment
} from "../../controllers/hrms/DepartmentController.js";

const router = Router();

router.post("/", addDepartment);
router.get("/", getAllDepartments);
router.delete("/:id", deleteDepartment);

export default router;