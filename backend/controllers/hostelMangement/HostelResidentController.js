import HostelResident from "../../models/hostelManagement/HostelResident.js";
import Hostel from "../../models/hostelManagement/Hostel.js";
import Room from "../../models/hostelManagement/Room.js";
import Student from "../../models/Student.js";

// Create a new hostel resident
export async function createHostelResident(req, res) {
  try {
    const { hostel, student, roomNumber, checkInDate, checkOutDate, status, emergencyContact, specialRequirements, notes } = req.body;

    // Check if student is already assigned to a hostel
    const existingResident = await HostelResident.findOne({ student, status: { $in: ["Active", "Temporary Leave"] } });
    if (existingResident) {
      return res.status(400).json({ error: "Student is already assigned to a hostel" });
    }

    // Check if room has available capacity
    const room = await Room.findOne({ hostel, roomNumber });
    if (!room) {
      return res.status(400).json({ error: "Room not found" });
    }

    if (room.occupants.length >= room.capacity) {
      return res.status(400).json({ error: "Room is at full capacity" });
    }

    // Create the resident
    const resident = new HostelResident({
      hostel,
      student,
      roomNumber,
      checkInDate,
      checkOutDate,
      status,
      emergencyContact,
      specialRequirements,
      notes
    });

    await resident.save();

    // Add student to room occupants
    await Room.findByIdAndUpdate(room._id, {
      $addToSet: { occupants: student }
    });

    // Add student to hostel students list
    await Hostel.findByIdAndUpdate(hostel, {
      $addToSet: { students: student }
    });

    // Populate the response
    const populatedResident = await HostelResident.findById(resident._id)
      .populate("hostel", "name location")
      .populate("student", "name rollNumber email");

    res.status(201).json(populatedResident);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all hostel residents
export async function getAllHostelResidents(req, res) {
  try {
    const residents = await HostelResident.find()
      .populate("hostel", "name location")
      .populate("student", "name rollNumber email phone")
      .sort({ createdAt: -1 });

    res.json(residents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get resident by ID
export async function getHostelResidentById(req, res) {
  try {
    const resident = await HostelResident.findById(req.params.id)
      .populate("hostel", "name location")
      .populate("student", "name rollNumber email phone");

    if (!resident) {
      return res.status(404).json({ error: "Resident not found" });
    }

    res.json(resident);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Update hostel resident
export async function updateHostelResident(req, res) {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // If changing room, check capacity
    if (updateData.roomNumber) {
      const room = await Room.findOne({ 
        hostel: updateData.hostel || (await HostelResident.findById(id)).hostel, 
        roomNumber: updateData.roomNumber 
      });
      
      if (!room) {
        return res.status(400).json({ error: "Room not found" });
      }

      if (room.occupants.length >= room.capacity) {
        return res.status(400).json({ error: "Room is at full capacity" });
      }
    }

    const updatedResident = await HostelResident.findByIdAndUpdate(
      id, 
      { ...updateData, updatedAt: new Date() }, 
      { new: true }
    ).populate("hostel", "name location")
     .populate("student", "name rollNumber email phone");

    if (!updatedResident) {
      return res.status(404).json({ error: "Resident not found" });
    }

    res.json(updatedResident);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Delete hostel resident
export async function deleteHostelResident(req, res) {
  try {
    const { id } = req.params;
    const resident = await HostelResident.findById(id);

    if (!resident) {
      return res.status(404).json({ error: "Resident not found" });
    }

    // Remove student from room occupants
    const room = await Room.findOne({ hostel: resident.hostel, roomNumber: resident.roomNumber });
    if (room) {
      await Room.findByIdAndUpdate(room._id, {
        $pull: { occupants: resident.student }
      });
    }

    // Remove student from hostel students list
    await Hostel.findByIdAndUpdate(resident.hostel, {
      $pull: { students: resident.student }
    });

    // Delete the resident
    await HostelResident.findByIdAndDelete(id);

    res.json({ message: "Resident removed successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get residents by hostel
export async function getResidentsByHostel(req, res) {
  try {
    const { hostelId } = req.params;
    const residents = await HostelResident.find({ hostel: hostelId })
      .populate("hostel", "name location")
      .populate("student", "name rollNumber email phone")
      .sort({ createdAt: -1 });

    res.json(residents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get residents by student
export async function getResidentsByStudent(req, res) {
  try {
    const { studentId } = req.params;
    const residents = await HostelResident.find({ student: studentId })
      .populate("hostel", "name location")
      .populate("student", "name rollNumber email phone")
      .sort({ createdAt: -1 });

    res.json(residents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get hostel statistics
export async function getHostelStatistics(req, res) {
  try {
    const totalResidents = await HostelResident.countDocuments();
    const activeResidents = await HostelResident.countDocuments({ status: "Active" });
    const inactiveResidents = await HostelResident.countDocuments({ status: "Inactive" });
    const temporaryLeave = await HostelResident.countDocuments({ status: "Temporary Leave" });
    const graduated = await HostelResident.countDocuments({ status: "Graduated" });

    const stats = {
      totalResidents,
      activeResidents,
      inactiveResidents,
      temporaryLeave,
      graduated,
      occupancyRate: totalResidents > 0 ? Math.round((activeResidents / totalResidents) * 100) : 0
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
} 