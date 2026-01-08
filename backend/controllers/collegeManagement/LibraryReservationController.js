import LibraryReservation from "../../models/collegeManagement/LibraryReservation.js";

// Get all reservations
export const getLibraryReservations = async (req, res) => {
  try {
    const reservations = await LibraryReservation.find()
      .populate('student')
      .populate('book')
      .sort({ priority: 1, createdAt: 1 });
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add new reservation
export const addReservation = async (req, res) => {
  try {
    // Check if book is already reserved by the same student
    const existingReservation = await LibraryReservation.findOne({
      student: req.body.student,
      book: req.body.book,
      status: { $in: ['PENDING', 'APPROVED'] }
    });

    if (existingReservation) {
      return res.status(400).json({ message: "You have already reserved this book" });
    }

    const reservation = new LibraryReservation({
      ...req.body,
      status: 'PENDING',
      priority: req.body.priority || 'NORMAL',
      requestDate: new Date()
    });

    const savedReservation = await reservation.save();
    res.status(201).json(savedReservation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update reservation
export const updateReservation = async (req, res) => {
  try {
    const reservation = await LibraryReservation.findById(req.params.id);
    
    if (!reservation) {
      return res.status(404).json({ message: "Reservation not found" });
    }

    // Update allowed fields
    if (req.body.status) reservation.status = req.body.status;
    if (req.body.priority) reservation.priority = req.body.priority;
    if (req.body.notes) reservation.notes = req.body.notes;

    // Update timestamps based on status
    if (req.body.status === 'APPROVED') {
      reservation.approvalDate = new Date();
    } else if (req.body.status === 'CANCELLED' || req.body.status === 'REJECTED') {
      reservation.closedDate = new Date();
    }

    const updatedReservation = await reservation.save();
    res.status(200).json(updatedReservation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete reservation
export const deleteReservation = async (req, res) => {
  try {
    await LibraryReservation.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Reservation deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}; 