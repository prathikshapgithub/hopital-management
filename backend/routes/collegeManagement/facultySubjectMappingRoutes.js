import { Router } from "express";
import {
  createFacultySubjectMapping,
  getAllFacultySubjectMappings,
  deleteFacultySubjectMapping
} from "../../controllers/collegeManagement/FacultySubjectMappingController.js";

const router = Router();

router.post("/", createFacultySubjectMapping);
router.get("/", getAllFacultySubjectMappings);
router.delete("/:id", deleteFacultySubjectMapping);

export default router;