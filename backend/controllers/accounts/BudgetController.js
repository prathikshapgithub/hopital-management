import Budget from "../../models/accounts/Budget.js";

// Add a budget record
export async function addBudget(req, res) {
  try {
    const { department, amount } = req.body;
    if (!department || !amount) return res.status(400).json({ error: "Department and amount are required" });
    const budget = new Budget({ department, amount });
    await budget.save();
    res.status(201).json(budget);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all budget records
export async function getAllBudgets(req, res) {
  try {
    const budgets = await Budget.find().populate('department', 'name');
    res.json(budgets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete a budget record
export async function deleteBudget(req, res) {
  try {
    const { id } = req.params;
    await Budget.findByIdAndDelete(id);
    res.json({ message: "Budget record deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Create a new budget
export async function createBudget(req, res) {
  try {
    const { department, amount } = req.body;
    if (!department || !amount) {
      return res.status(400).json({ message: "Department and amount are required." });
    }
    const budget = new Budget({ department, amount });
    await budget.save();
    res.status(201).json({ message: "Budget created successfully", budget });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}