import { Router } from "express";
import {
  issueBook,
  getAllIssues,
  returnBook,
  deleteIssueRecord
} from "../../controllers/collegeManagement/LibraryIssueController.js";

const router = Router();

router.post("/", issueBook);
router.get("/", getAllIssues);
router.put("/:id/return", returnBook);
router.delete("/:id", deleteIssueRecord);

export default router;