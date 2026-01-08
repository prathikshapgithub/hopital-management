import FacultySubjectMapping from "../../models/collegeManagement/FacultySubjectMapping.js";

// Create a new mapping
export async function createFacultySubjectMapping(req, res) {
  try {
    const mapping = new FacultySubjectMapping(req.body);
    await mapping.save();
    res.status(201).json(mapping);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all mappings
export async function getAllFacultySubjectMappings(req, res) {
  try {
    const mappings = await FacultySubjectMapping.find();
    res.json(mappings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete a mapping
export async function deleteFacultySubjectMapping(req, res) {
  try {
    const { id } = req.params;
    await FacultySubjectMapping.findByIdAndDelete(id);
    res.json({ message: "Mapping deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}