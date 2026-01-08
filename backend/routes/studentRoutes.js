import { Router } from 'express';
const router = Router();
import { getAllStudents, getStudentById, createStudent, updateAttendance, totalAttendance, updateStudent, deleteStudent } from '../controllers/studentController.js';

router.get('/', getAllStudents);
router.get('/:id', getStudentById);
router.post('/', createStudent);
router.post('/update-attendance', updateAttendance);
router.post('/total-attendance', totalAttendance);
router.put('/:id', updateStudent);
router.delete('/:email', deleteStudent);

export default router;
