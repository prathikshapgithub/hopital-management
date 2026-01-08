import Admin from "../models/Admin.js";
import Faculty from "../models/Faculty.js";
import pkg from "jsonwebtoken";
const { sign } = pkg;

const secret = "secret";

export async function adminFacultyLogin(req, res) {
  const { email, password } = req.body;

  try {
    let user = await Admin.findOne({ email });

    if (!user) {
      user = await Faculty.findOne({ email });
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
    }
    let isAdmin = user.isAdmin;
    // Validate password
    const isValidPassword = user.password === password;
    if (!isValidPassword) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = sign({ id: user._id, isAdmin: isAdmin }, secret);

    res.json({ token, isAdmin });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
