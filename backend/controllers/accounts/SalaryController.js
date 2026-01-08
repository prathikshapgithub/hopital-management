import Salary from "../../models/accounts/Salary.js";

// Add a salary record
export async function addSalary(req, res) {
  try {
    const salary = new Salary(req.body);
    await salary.save();
    res.status(201).json(salary);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all salary records
export async function getAllSalaries(req, res) {
  try {
    const salaries = await Salary.find();
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete a salary record
export async function deleteSalary(req, res) {
  try {
    const { id } = req.params;
    await Salary.findByIdAndDelete(id);
    res.json({ message: "Salary record deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}