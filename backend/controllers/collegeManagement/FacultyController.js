import Faculty from "../../models/collegeManagement/Faculty.js";
import Department from "../../models/collegeManagement/CollegeDepartment.js";

export async function getAllFaculty(req, res) {
  try {
    const faculty = await Faculty.find().populate('department', 'name');
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getFacultyById(req, res) {
  try {
    const faculty = await Faculty.findById(req.params.id).populate('department', 'name');
    if (!faculty) {
      return res.status(404).json({ error: "Faculty not found" });
    }
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function createFaculty(req, res) {
  try {
    const {
      name,
      email,
      phone,
      department,
      designation,
      qualification,
      specialization,
      joiningDate,
      experience,
      salary,
      status,
      address,
      emergencyContact
    } = req.body;

    // Check if department exists
    const departmentExists = await Department.findById(department);
    if (!departmentExists) {
      return res.status(400).json({ error: "Department not found" });
    }

    // Check if email already exists
    const existingFaculty = await Faculty.findOne({ email });
    if (existingFaculty) {
      return res.status(400).json({ error: "Email already exists" });
    }

    const faculty = new Faculty({
      name,
      email,
      phone,
      department,
      designation,
      qualification,
      specialization,
      joiningDate,
      experience,
      salary,
      status,
      address,
      emergencyContact
    });

    await faculty.save();
    const populatedFaculty = await Faculty.findById(faculty._id).populate('department', 'name');
    res.status(201).json(populatedFaculty);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function updateFaculty(req, res) {
  try {
    const {
      name,
      email,
      phone,
      department,
      designation,
      qualification,
      specialization,
      joiningDate,
      experience,
      salary,
      status,
      address,
      emergencyContact
    } = req.body;

    // Check if department exists
    if (department) {
      const departmentExists = await Department.findById(department);
      if (!departmentExists) {
        return res.status(400).json({ error: "Department not found" });
      }
    }

    // Check if email already exists for other faculty
    if (email) {
      const existingFaculty = await Faculty.findOne({ email, _id: { $ne: req.params.id } });
      if (existingFaculty) {
        return res.status(400).json({ error: "Email already exists" });
      }
    }

    const faculty = await Faculty.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        phone,
        department,
        designation,
        qualification,
        specialization,
        joiningDate,
        experience,
        salary,
        status,
        address,
        emergencyContact
      },
      { new: true, runValidators: true }
    ).populate('department', 'name');

    if (!faculty) {
      return res.status(404).json({ error: "Faculty not found" });
    }

    res.json(faculty);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function deleteFaculty(req, res) {
  try {
    const faculty = await Faculty.findByIdAndDelete(req.params.id);
    if (!faculty) {
      return res.status(404).json({ error: "Faculty not found" });
    }
    res.json({ message: "Faculty deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getFacultyByDepartment(req, res) {
  try {
    const { departmentId } = req.params;
    const faculty = await Faculty.find({ department: departmentId }).populate('department', 'name');
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}