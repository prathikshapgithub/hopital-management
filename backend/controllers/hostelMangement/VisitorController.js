import HostelVisitor from "../../models/hostelManagement/HostelVisitor.js";

// Log a new visitor
export async function logVisitor(req, res) {
  try {
    const visitor = new HostelVisitor(req.body);
    await visitor.save();
    res.status(201).json({ message: "Visitor logged", visitor });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all visitors for a student
export async function getVisitorsByStudent(req, res) {
  try {
    const { studentId } = req.params;
    const visitors = await HostelVisitor.find({ student: studentId });
    res.json(visitors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Update out time for a visitor
export async function updateOutTime(req, res) {
  try {
    const { id } = req.params;
    const { outTime } = req.body;
    const visitor = await HostelVisitor.findByIdAndUpdate(
      id,
      { outTime },
      { new: true }
    );
    if (!visitor) {
      return res.status(404).json({ message: "Visitor not found" });
    }
    res.json({ message: "Out time updated", visitor });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}