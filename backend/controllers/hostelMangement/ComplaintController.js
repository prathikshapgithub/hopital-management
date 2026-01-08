import HostelComplaint from "../../models/hostelManagement/HostelComplaint.js";

// Student raises a complaint
export async function createComplaint(req, res) {
  try {
    const complaint = new HostelComplaint(req.body);
    await complaint.save();
    res.status(201).json({ message: "Complaint submitted", complaint });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all complaints (for admin/warden)
export async function getAllComplaints(req, res) {
  try {
    const complaints = await HostelComplaint.find().populate("student hostel");
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Update complaint status (admin/warden)
export async function updateComplaintStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const update = { status };
    if (status === "resolved") update.resolvedAt = new Date();
    const complaint = await HostelComplaint.findByIdAndUpdate(id, update, { new: true });
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }
    res.json({ message: "Complaint status updated", complaint });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}