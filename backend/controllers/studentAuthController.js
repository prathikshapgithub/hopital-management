import Student from '../models/Student.js';
import pkg from 'jsonwebtoken';
const { sign } = pkg;

const secret = "secret";
export async function studentLogin(req, res) {
  const { email, password } = req.body;
  try {
    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Validate password
    const isValidPassword = student.password === password;
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = sign({ id: student._id }, secret);

    res.json({ token, authenticated: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
