import Department from "../../models/collegeManagement/CollegeDepartment.js";

export async function getAllDepartments(req, res) {
  try {
    const departments = await Department.find()
      .populate('studentCount')
      .populate('facultyCount');
    res.json(departments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getDepartmentById(req, res) {
  try {
    const department = await Department.findById(req.params.id)
      .populate('studentCount')
      .populate('facultyCount');
    if (!department) {
      return res.status(404).json({ error: "Department not found" });
    }
    res.json(department);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function createDepartment(req, res) {
  try {
    const {
      name,
      code,
      description,
      established,
      headOfDepartment,
      contactInfo,
      status
    } = req.body;

    // Check if name already exists
    const existingName = await Department.findOne({ name });
    if (existingName) {
      return res.status(400).json({ error: "Department name already exists" });
    }

    // Check if code already exists
    const existingCode = await Department.findOne({ code });
    if (existingCode) {
      return res.status(400).json({ error: "Department code already exists" });
    }

    const department = new Department({
      name,
      code,
      description,
      established,
      headOfDepartment,
      contactInfo,
      status
    });
    await department.save();
    res.status(201).json(department);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function updateDepartment(req, res) {
  try {
    const {
      name,
      code,
      description,
      established,
      headOfDepartment,
      contactInfo,
      status
    } = req.body;

    // Check if name already exists for other departments
    if (name) {
      const existingName = await Department.findOne({ name, _id: { $ne: req.params.id } });
      if (existingName) {
        return res.status(400).json({ error: "Department name already exists" });
      }
    }

    // Check if code already exists for other departments
    if (code) {
      const existingCode = await Department.findOne({ code, _id: { $ne: req.params.id } });
      if (existingCode) {
        return res.status(400).json({ error: "Department code already exists" });
      }
    }

    const department = await Department.findByIdAndUpdate(
      req.params.id,
      {
        name,
        code,
        description,
        established,
        headOfDepartment,
        contactInfo,
        status
      },
      { new: true, runValidators: true }
    ).populate('studentCount').populate('facultyCount');

    if (!department) {
      return res.status(404).json({ error: "Department not found" });
    }

    res.json(department);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function deleteDepartment(req, res) {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) {
      return res.status(404).json({ error: "Department not found" });
    }

    // Check if department has students or faculty
    const studentCount = await Department.findById(req.params.id).populate('studentCount');
    const facultyCount = await Department.findById(req.params.id).populate('facultyCount');

    if (studentCount.studentCount > 0 || facultyCount.facultyCount > 0) {
      return res.status(400).json({ 
        error: "Cannot delete department. It has associated students or faculty members." 
      });
    }

    await Department.findByIdAndDelete(req.params.id);
    res.json({ message: "Department deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getDepartmentStats(req, res) {
  try {
    const departments = await Department.find()
      .populate('studentCount')
      .populate('facultyCount');

    const stats = {
      totalDepartments: departments.length,
      activeDepartments: departments.filter(d => d.status === 'Active').length,
      totalStudents: departments.reduce((sum, dept) => sum + (dept.studentCount || 0), 0),
      totalFaculty: departments.reduce((sum, dept) => sum + (dept.facultyCount || 0), 0),
      departmentsWithStats: departments.map(dept => ({
        id: dept._id,
        name: dept.name,
        code: dept.code,
        students: dept.studentCount || 0,
        faculty: dept.facultyCount || 0,
        status: dept.status
      }))
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}