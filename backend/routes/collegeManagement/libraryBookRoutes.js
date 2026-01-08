import { Router } from "express";
import {
  addLibraryBook,
  getAllLibraryBooks,
  deleteLibraryBook
} from "../../controllers/collegeManagement/LibraryBookController.js";

const router = Router();

router.post("/", addLibraryBook);
router.get("/", getAllLibraryBooks);
router.delete("/:id", deleteLibraryBook);

export default router;