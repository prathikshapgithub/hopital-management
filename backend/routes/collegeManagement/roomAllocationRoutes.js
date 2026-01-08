import { Router } from "express";
import {
  createRoomAllocation,
  getAllRoomAllocations,
  deleteRoomAllocation
} from "../../controllers/collegeManagement/RoomAllocationController.js";

const router = Router();

router.post("/", createRoomAllocation);
router.get("/", getAllRoomAllocations);
router.delete("/:id", deleteRoomAllocation);

export default router;