import { Router } from 'express';
const router = Router();
import { getAllFaculty, getFacultyById, createFaculty, updateFaculty, deleteFaculty } from '../controllers/facultyController.js';

router.get('/', getAllFaculty);
router.get('/:id', getFacultyById);
router.post('/', createFaculty);
router.put('/:id', updateFaculty);
router.delete('/:email', deleteFaculty);

export default router;
