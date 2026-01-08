import Contract from "../../models/hrms/Contract.js";
import Employee from "../../models/hrms/Employee.js";
import path from "path";
import fs from "fs";

// Add contract (with file upload)
export async function addContract(req, res) {
  try {
    const { employee, contractType, startDate, endDate } = req.body;
    const file = req.file;
    if (!file) return res.status(400).json({ error: "Document is required" });

    const documentUrl = `/uploads/contracts/${file.filename}`;
    const contract = new Contract({ employee, contractType, startDate, endDate, documentUrl });
    await contract.save();
    res.status(201).json(contract);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all contracts
export async function getAllContracts(req, res) {
  try {
    const contracts = await Contract.find().populate("employee", "name");
    const formatted = contracts.map(c => ({
      _id: c._id,
      employeeName: c.employee?.name,
      contractType: c.contractType,
      startDate: c.startDate,
      endDate: c.endDate,
      documentUrl: c.documentUrl
    }));
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete contract (and file)
export async function deleteContract(req, res) {
  try {
    const { id } = req.params;
    const contract = await Contract.findById(id);
    if (contract) {
      // Remove file from disk
      const filePath = path.join(process.cwd(), "public", contract.documentUrl);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      await contract.deleteOne();
    }
    res.json({ message: "Contract deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}