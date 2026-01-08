import { Router } from "express";
import multer from "multer";
import path from "path";
import {
  addContract,
  getAllContracts,
  deleteContract
} from "../../controllers/hrms/ContractController.js";

const router = Router();

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), "public", "uploads", "contracts"));
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

router.post("/", upload.single("document"), addContract);
router.get("/", getAllContracts);
router.delete("/:id", deleteContract);

export default router;