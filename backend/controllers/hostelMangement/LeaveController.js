import HostelLeave from "../../models/hostelManagement/HostelLeave.js";

// Student applies for leave
export async function applyLeave(req, res) {
  try {
    const leave = new HostelLeave(req.body);
    await leave.save();
    res.status(201).json({ message: "Leave application submitted", leave });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Warden views all leave requests
export async function getAllLeaves(req, res) {
  try {
    const leaves = await HostelLeave.find().populate("student hostel");
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Warden approves/rejects leave
export async function updateLeaveStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const leave = await HostelLeave.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    if (!leave) {
      return res.status(404).json({ message: "Leave not found" });
    }
    res.json({ message: "Leave status updated", leave });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}