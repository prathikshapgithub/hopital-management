import LibraryIssue from "../../models/collegeManagement/LibraryIssue.js";

// Issue a book
export async function issueBook(req, res) {
  try {
    const issue = new LibraryIssue(req.body);
    await issue.save();
    res.status(201).json(issue);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all issue/return records
export async function getAllIssues(req, res) {
  try {
    const records = await LibraryIssue.find();
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Return a book
export async function returnBook(req, res) {
  try {
    const { id } = req.params;
    const { returnDate } = req.body;
    const updated = await LibraryIssue.findByIdAndUpdate(
      id,
      { returnDate },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Delete an issue record
export async function deleteIssueRecord(req, res) {
  try {
    const { id } = req.params;
    await LibraryIssue.findByIdAndDelete(id);
    res.json({ message: "Issue record deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}