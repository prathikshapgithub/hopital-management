import RoomAllocation from "../../models/collegeManagement/RoomAllocation.js";

// Create a new room/lab allocation
export async function createRoomAllocation(req, res) {
  try {
    const allocation = new RoomAllocation(req.body);
    await allocation.save();
    res.status(201).json(allocation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all room/lab allocations
export async function getAllRoomAllocations(req, res) {
  try {
    const allocations = await RoomAllocation.find();
    res.json(allocations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete a room/lab allocation
export async function deleteRoomAllocation(req, res) {
  try {
    const { id } = req.params;
    await RoomAllocation.findByIdAndDelete(id);
    res.json({ message: "Room/Lab allocation deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}