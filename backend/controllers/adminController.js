import Admin from '../models/Admin.js';
import Faculty from '../models/Faculty.js';
import Student from '../models/Student.js';

export async function getAdminById(req, res) {
  try {
    const admin = await Admin.findById(req.params.id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }
    res.json(admin);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function createFaculty(req, res) {
  try {
    // Create faculty
    const newFaculty = new Faculty(req.body);
    await newFaculty.save();
    res.status(201).json({
      message: "Faculty Created Successfully",
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function createStudent(req, res) {
  try {
    // Create student
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.status(201).json({
      message: "Student Created Successfully",
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}
