import Room from "../../models/hostelManagement/Room.js";

// Create a new room
export async function createRoom(req, res) {
  try {
    const room = new Room(req.body);
    await room.save();
    res.status(201).json({ message: "Room created", room });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all rooms in a hostel
export async function getRoomsByHostel(req, res) {
  try {
    const { hostelId } = req.params;
    const rooms = await Room.find({ hostel: hostelId }).populate("occupants");
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Assign a student to a room
export async function assignStudentToRoom(req, res) {
  try {
    const { roomId, studentId } = req.body;
    const room = await Room.findByIdAndUpdate(
      roomId,
      { $addToSet: { occupants: studentId } },
      { new: true }
    );
    res.json({ message: "Student assigned to room", room });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Remove a student from a room
export async function removeStudentFromRoom(req, res) {
  try {
    const { roomId, studentId } = req.body;
    const room = await Room.findByIdAndUpdate(
      roomId,
      { $pull: { occupants: studentId } },
      { new: true }
    );
    res.json({ message: "Student removed from room", room });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}