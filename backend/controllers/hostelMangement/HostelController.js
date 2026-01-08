import Hostel from "../../models/hostelManagement/Hostel.js";

// Create a new hostel
export async function createHostel(req, res) {
  try {
    const { name, location, capacity, totalRooms } = req.body;
    const hostel = new Hostel({ name, location, capacity, totalRooms });
    await hostel.save();
    res.status(201).json(hostel);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all hostels
export async function getAllHostels(req, res) {
  try {
    const hostels = await Hostel.find().populate("students");
    res.json(hostels);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Assign a student to a hostel
export async function assignStudent(req, res) {
  try {
    const { hostelId, studentId } = req.body;
    const hostel = await Hostel.findByIdAndUpdate(
      hostelId,
      { $addToSet: { students: studentId } },
      { new: true }
    );
    res.json({ message: "Student assigned", hostel });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}


// Update hostel details
export async function updateHostel(req, res) {
  try {
    const { id } = req.params;
    const updatedHostel = await Hostel.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedHostel) {
      return res.status(404).json({ message: "Hostel not found" });
    }
    res.json({ message: "Hostel updated", hostel: updatedHostel });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Delete a hostel
export async function deleteHostel(req, res) {
  try {
    const { id } = req.params;
    const deletedHostel = await Hostel.findByIdAndDelete(id);
    if (!deletedHostel) {
      return res.status(404).json({ message: "Hostel not found" });
    }
    res.json({ message: "Hostel deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}