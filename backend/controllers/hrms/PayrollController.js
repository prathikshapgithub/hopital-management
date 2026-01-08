import Payroll from "../../models/hrms/Payroll.js";

// Generate payroll
export async function generatePayroll(req, res) {
  try {
    const payroll = new Payroll(req.body);
    await payroll.save();
    res.status(201).json(payroll);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all payrolls
export async function getAllPayrolls(req, res) {
  try {
    const payrolls = await Payroll.find();
    res.json(payrolls);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete payroll
export async function deletePayroll(req, res) {
  try {
    const { id } = req.params;
    await Payroll.findByIdAndDelete(id);
    res.json({ message: "Payroll deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}