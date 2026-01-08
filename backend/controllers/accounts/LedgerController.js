import Ledger from "../../models/accounts/Ledger.js";

// Add a ledger entry
export async function addLedger(req, res) {
  try {
    const ledger = new Ledger(req.body);
    await ledger.save();
    res.status(201).json(ledger);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all ledger entries
export async function getAllLedgers(req, res) {
  try {
    const ledgers = await Ledger.find();
    res.json(ledgers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete a ledger entry
export async function deleteLedger(req, res) {
  try {
    const { id } = req.params;
    await Ledger.findByIdAndDelete(id);
    res.json({ message: "Ledger entry deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}