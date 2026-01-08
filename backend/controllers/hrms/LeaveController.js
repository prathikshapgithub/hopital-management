import Leave from "../../models/hrms/Leave.js";

// Apply for leave
export async function applyLeave(req, res) {
  try {
    const leave = new Leave(req.body);
    await leave.save();
    res.status(201).json(leave);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all leave requests
export async function getAllLeaves(req, res) {
  try {
    const leaves = await Leave.find();
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Approve leave
export async function approveLeave(req, res) {
  try {
    const { id } = req.params;
    const leave = await Leave.findByIdAndUpdate(id, { status: "Approved" }, { new: true });
    res.json(leave);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Reject leave
export async function rejectLeave(req, res) {
  try {
    const { id } = req.params;
    const leave = await Leave.findByIdAndUpdate(id, { status: "Rejected" }, { new: true });
    res.json(leave);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Delete leave
export async function deleteLeave(req, res) {
  try {
    const { id } = req.params;
    await Leave.findByIdAndDelete(id);
    res.json({ message: "Leave deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}