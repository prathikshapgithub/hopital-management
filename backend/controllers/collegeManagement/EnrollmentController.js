import Enrollment from "../../models/collegeManagement/Enrollment.js";
import Department from "../../models/collegeManagement/CollegeDepartment.js";

// Get all enrollments (populate department)
export async function getAllEnrollments(req, res) {
  try {
    const enrollments = await Enrollment.find().populate("department", "name");
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get enrollment by ID
export async function getEnrollmentById(req, res) {
  try {
    const enrollment = await Enrollment.findById(req.params.id).populate("department", "name");
    if (!enrollment) {
      return res.status(404).json({ error: "Enrollment not found" });
    }
    res.json(enrollment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Create enrollment
export async function createEnrollment(req, res) {
  try {
    const {
      studentName,
      email,
      phone,
      dateOfBirth,
      gender,
      department,
      course,
      academicYear,
      studentId,
      address,
      guardian,
      feeStructure,
      previousInstitution,
      achievements,
      notes
    } = req.body;

    // Check if department exists
    const dept = await Department.findById(department);
    if (!dept) {
      return res.status(400).json({ error: "Invalid department" });
    }

    // Check if email already exists
    const existingEmail = await Enrollment.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ error: "Email already exists" });
    }

    // Check if student ID already exists
    const existingStudentId = await Enrollment.findOne({ studentId });
    if (existingStudentId) {
      return res.status(400).json({ error: "Student ID already exists" });
    }

    const enrollment = new Enrollment({
      studentName,
      email,
      phone,
      dateOfBirth,
      gender,
      department,
      course,
      academicYear,
      studentId,
      address,
      guardian,
      feeStructure,
      previousInstitution,
      achievements,
      notes
    });

    await enrollment.save();
    const populatedEnrollment = await Enrollment.findById(enrollment._id).populate("department", "name");
    res.status(201).json(populatedEnrollment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Update enrollment
export async function updateEnrollment(req, res) {
  try {
    const {
      studentName,
      email,
      phone,
      dateOfBirth,
      gender,
      department,
      course,
      academicYear,
      studentId,
      address,
      guardian,
      feeStructure,
      status,
      previousInstitution,
      achievements,
      notes
    } = req.body;

    // Check if department exists
    if (department) {
      const dept = await Department.findById(department);
      if (!dept) {
        return res.status(400).json({ error: "Invalid department" });
      }
    }

    // Check if email already exists for other students
    if (email) {
      const existingEmail = await Enrollment.findOne({ email, _id: { $ne: req.params.id } });
      if (existingEmail) {
        return res.status(400).json({ error: "Email already exists" });
      }
    }

    // Check if student ID already exists for other students
    if (studentId) {
      const existingStudentId = await Enrollment.findOne({ studentId, _id: { $ne: req.params.id } });
      if (existingStudentId) {
        return res.status(400).json({ error: "Student ID already exists" });
      }
    }

    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      {
        studentName,
        email,
        phone,
        dateOfBirth,
        gender,
        department,
        course,
        academicYear,
        studentId,
        address,
        guardian,
        feeStructure,
        status,
        previousInstitution,
        achievements,
        notes
      },
      { new: true, runValidators: true }
    ).populate("department", "name");

    if (!enrollment) {
      return res.status(404).json({ error: "Enrollment not found" });
    }

    res.json(enrollment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Delete enrollment
export async function deleteEnrollment(req, res) {
  try {
    const enrollment = await Enrollment.findByIdAndDelete(req.params.id);
    if (!enrollment) {
      return res.status(404).json({ error: "Enrollment not found" });
    }
    res.json({ message: "Enrollment deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Update fee payment
export async function updateFeePayment(req, res) {
  try {
    const { paidAmount, paymentDate } = req.body;
    
    const enrollment = await Enrollment.findById(req.params.id);
    if (!enrollment) {
      return res.status(404).json({ error: "Enrollment not found" });
    }

    enrollment.feeStructure.paidAmount += Number(paidAmount);
    enrollment.feeStructure.lastPaymentDate = paymentDate || new Date();
    
    await enrollment.save();
    
    const updatedEnrollment = await Enrollment.findById(req.params.id).populate("department", "name");
    res.json(updatedEnrollment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get enrollments by department
export async function getEnrollmentsByDepartment(req, res) {
  try {
    const { departmentId } = req.params;
    const enrollments = await Enrollment.find({ department: departmentId }).populate("department", "name");
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get fee statistics
export async function getFeeStatistics(req, res) {
  try {
    const enrollments = await Enrollment.find();
    
    const stats = {
      totalStudents: enrollments.length,
      totalFees: enrollments.reduce((sum, enrollment) => sum + enrollment.feeStructure.totalAmount, 0),
      totalPaid: enrollments.reduce((sum, enrollment) => sum + enrollment.feeStructure.paidAmount, 0),
      totalPending: enrollments.reduce((sum, enrollment) => sum + enrollment.feeStructure.pendingAmount, 0),
      paidStudents: enrollments.filter(e => e.feeStructure.paymentStatus === 'Paid').length,
      partialStudents: enrollments.filter(e => e.feeStructure.paymentStatus === 'Partial').length,
      pendingStudents: enrollments.filter(e => e.feeStructure.paymentStatus === 'Pending').length
    };
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}