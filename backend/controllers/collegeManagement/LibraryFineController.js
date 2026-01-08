import LibraryFine from "../../models/collegeManagement/LibraryFine.js";

// Get all fines
export const getAllFines = async (req, res) => {
  try {
    const fines = await LibraryFine.find().populate('student').populate('book');
    res.status(200).json(fines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add new fine
export const addFine = async (req, res) => {
  const fine = new LibraryFine(req.body);
  try {
    const savedFine = await fine.save();
    res.status(201).json(savedFine);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete fine
export const deleteFine = async (req, res) => {
  try {
    await LibraryFine.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Fine deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update fine payment
export const updateFinePayment = async (req, res) => {
  try {
    const { paymentAmount, paymentMethod, paymentDate } = req.body;
    const fine = await LibraryFine.findById(req.params.id);
    
    if (!fine) {
      return res.status(404).json({ message: "Fine not found" });
    }

    fine.amountPaid = paymentAmount;
    fine.paymentMethod = paymentMethod;
    fine.paymentDate = paymentDate;
    fine.status = fine.amountPaid >= fine.amount ? 'PAID' : 'PARTIALLY_PAID';
    
    const updatedFine = await fine.save();
    res.status(200).json(updatedFine);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Waive fine
export const waiveFine = async (req, res) => {
  try {
    const { reason } = req.body;
    const fine = await LibraryFine.findById(req.params.id);
    
    if (!fine) {
      return res.status(404).json({ message: "Fine not found" });
    }

    fine.status = 'WAIVED';
    fine.waiverReason = reason;
    fine.waiverDate = new Date();
    
    const updatedFine = await fine.save();
    res.status(200).json(updatedFine);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};