import { Router } from "express";
import {
  createHostel,
  getAllHostels,
  assignStudent,
  updateHostel,
  deleteHostel
} from "../../controllers/hostelMangement/HostelController.js";

const router = Router();

router.post("/", createHostel);
router.get("/", getAllHostels);
router.post("/assign", assignStudent);
router.put("/:id", updateHostel);
router.delete("/:id", deleteHostel);

export default router;