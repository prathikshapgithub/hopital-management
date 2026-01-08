import Faculty from '../models/Faculty.js';

export async function getAllFaculty(req, res) {
  try {
    const faculty = await find();
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getFacultyById(req, res) {
  try {
    const faculty = await findById(req.params.id);
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty member not found' });
    }
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function createFaculty(req, res) {
  try {
    const newFaculty = new Faculty(req.body);
    await newFaculty.save();
    res.status(201).json(newFaculty);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function updateFaculty(req, res) {
  try {
    const updatedFaculty = await findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedFaculty) {
      return res.status(404).json({ message: 'Faculty member not found' });
    }
    res.json(updatedFaculty);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function deleteFaculty(req, res) {
  try {
    const faculty = await findOne({ email: req.params.email });

    if (!faculty) {
      return res.status(404).json({ message: "Faculty not found" });
    }

    const deletedFaculty = await findByIdAndDelete(faculty._id);
    if (!deletedFaculty) {
      return res.status(404).json({ message: 'Faculty member not found' });
    }
    res.json({ message: 'Faculty member deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
