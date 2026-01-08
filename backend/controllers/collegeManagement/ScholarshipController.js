import Scholarship from "../../models/collegeManagement/Scholarship.js";
import Enrollment from "../../models/collegeManagement/Enrollment.js";
import CollegeDepartment from "../../models/collegeManagement/CollegeDepartment.js";

// Create a new scholarship
export async function createScholarship(req, res) {
  try {
    const scholarship = new Scholarship(req.body);
    await scholarship.save();
    res.status(201).json(scholarship);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all scholarships with populated data
export async function getAllScholarships(req, res) {
  try {
    const scholarships = await Scholarship.find()
      .populate('eligibilityCriteria.departments', 'name code')
      .populate('recipients.student', 'studentName email studentId department')
      .populate('applications.student', 'studentName email studentId department');
    res.json(scholarships);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get scholarship by ID
export async function getScholarshipById(req, res) {
  try {
    const { id } = req.params;
    const scholarship = await Scholarship.findById(id)
      .populate('eligibilityCriteria.departments', 'name code')
      .populate('recipients.student', 'studentName email studentId department')
      .populate('applications.student', 'studentName email studentId department');
    
    if (!scholarship) {
      return res.status(404).json({ error: "Scholarship not found" });
    }
    res.json(scholarship);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Update scholarship
export async function updateScholarship(req, res) {
  try {
    const { id } = req.params;
    const scholarship = await Scholarship.findByIdAndUpdate(id, req.body, { new: true })
      .populate('eligibilityCriteria.departments', 'name code')
      .populate('recipients.student', 'studentName email studentId department')
      .populate('applications.student', 'studentName email studentId department');
    
    if (!scholarship) {
      return res.status(404).json({ error: "Scholarship not found" });
    }
    res.json(scholarship);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Delete a scholarship
export async function deleteScholarship(req, res) {
  try {
    const { id } = req.params;
    const scholarship = await Scholarship.findByIdAndDelete(id);
    
    if (!scholarship) {
      return res.status(404).json({ error: "Scholarship not found" });
    }
    res.json({ message: "Scholarship deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Apply for scholarship
export async function applyForScholarship(req, res) {
  try {
    const { scholarshipId } = req.params;
    const { studentId, essay, documents } = req.body;

    const scholarship = await Scholarship.findById(scholarshipId);
    if (!scholarship) {
      return res.status(404).json({ error: "Scholarship not found" });
    }

    if (!scholarship.isActive || scholarship.status !== 'Active') {
      return res.status(400).json({ error: "Scholarship is not accepting applications" });
    }

    // Check if student already applied
    const existingApplication = scholarship.applications.find(
      app => app.student.toString() === studentId
    );
    if (existingApplication) {
      return res.status(400).json({ error: "Student has already applied for this scholarship" });
    }

    // Add application
    scholarship.applications.push({
      student: studentId,
      essay: essay,
      documents: documents || []
    });

    await scholarship.save();
    res.status(201).json({ message: "Application submitted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Review application
export async function reviewApplication(req, res) {
  try {
    const { scholarshipId, applicationId } = req.params;
    const { status, reviewerNotes, interviewScore } = req.body;

    const scholarship = await Scholarship.findById(scholarshipId);
    if (!scholarship) {
      return res.status(404).json({ error: "Scholarship not found" });
    }

    const application = scholarship.applications.id(applicationId);
    if (!application) {
      return res.status(404).json({ error: "Application not found" });
    }

    application.status = status;
    application.reviewerNotes = reviewerNotes;
    application.interviewScore = interviewScore;
    application.reviewedBy = req.body.reviewedBy;
    application.reviewedDate = new Date();

    await scholarship.save();
    res.json({ message: "Application reviewed successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Award scholarship to student
export async function awardScholarship(req, res) {
  try {
    const { scholarshipId } = req.params;
    const { studentId, amount, academicYear, notes } = req.body;

    const scholarship = await Scholarship.findById(scholarshipId);
    if (!scholarship) {
      return res.status(404).json({ error: "Scholarship not found" });
    }

    // Check if student already received this scholarship
    const existingRecipient = scholarship.recipients.find(
      rec => rec.student.toString() === studentId && rec.academicYear === academicYear
    );
    if (existingRecipient) {
      return res.status(400).json({ error: "Student already received this scholarship for this academic year" });
    }

    // Add recipient
    scholarship.recipients.push({
      student: studentId,
      amount: amount,
      academicYear: academicYear,
      notes: notes
    });

    await scholarship.save();
    res.status(201).json({ message: "Scholarship awarded successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Update recipient status
export async function updateRecipientStatus(req, res) {
  try {
    const { scholarshipId, recipientId } = req.params;
    const { status, notes } = req.body;

    const scholarship = await Scholarship.findById(scholarshipId);
    if (!scholarship) {
      return res.status(404).json({ error: "Scholarship not found" });
    }

    const recipient = scholarship.recipients.id(recipientId);
    if (!recipient) {
      return res.status(404).json({ error: "Recipient not found" });
    }

    recipient.status = status;
    recipient.notes = notes;

    await scholarship.save();
    res.json({ message: "Recipient status updated successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get eligible students for scholarship
export async function getEligibleStudents(req, res) {
  try {
    const { scholarshipId } = req.params;
    
    const scholarship = await Scholarship.findById(scholarshipId);
    if (!scholarship) {
      return res.status(404).json({ error: "Scholarship not found" });
    }

    // Build query based on eligibility criteria
    let query = { status: 'Active' };

    if (scholarship.eligibilityCriteria.departments?.length > 0) {
      query.department = { $in: scholarship.eligibilityCriteria.departments };
    }

    if (scholarship.eligibilityCriteria.gender && scholarship.eligibilityCriteria.gender !== 'Any') {
      query.gender = scholarship.eligibilityCriteria.gender;
    }

    const students = await Enrollment.find(query)
      .populate('department', 'name code')
      .select('studentName email studentId department gender feeStructure');

    // Filter by additional criteria (GPA, income, etc.)
    const eligibleStudents = students.filter(student => {
      // Add your filtering logic here based on GPA, income, etc.
      // This is a simplified version
      return true;
    });

    res.json(eligibleStudents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get scholarship statistics
export async function getScholarshipStats(req, res) {
  try {
    const scholarships = await Scholarship.find();
    
    const stats = {
      totalScholarships: scholarships.length,
      activeScholarships: scholarships.filter(s => s.status === 'Active').length,
      totalBudget: scholarships.reduce((sum, s) => sum + (s.totalBudget || 0), 0),
      totalDistributed: scholarships.reduce((sum, s) => sum + s.totalDistributed, 0),
      totalRecipients: scholarships.reduce((sum, s) => sum + s.recipientCount, 0),
      totalApplications: scholarships.reduce((sum, s) => sum + s.applicationCount, 0),
      pendingApplications: scholarships.reduce((sum, s) => sum + s.pendingApplications, 0),
      byType: {},
      byStatus: {}
    };

    // Group by type
    scholarships.forEach(scholarship => {
      stats.byType[scholarship.type] = (stats.byType[scholarship.type] || 0) + 1;
      stats.byStatus[scholarship.status] = (stats.byStatus[scholarship.status] || 0) + 1;
    });

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get scholarships by department
export async function getScholarshipsByDepartment(req, res) {
  try {
    const { departmentId } = req.params;
    
    const scholarships = await Scholarship.find({
      'eligibilityCriteria.departments': departmentId
    }).populate('eligibilityCriteria.departments', 'name code');
    
    res.json(scholarships);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get student's scholarships
export async function getStudentScholarships(req, res) {
  try {
    const { studentId } = req.params;
    
    const scholarships = await Scholarship.find({
      $or: [
        { 'recipients.student': studentId },
        { 'applications.student': studentId }
      ]
    }).populate('eligibilityCriteria.departments', 'name code');
    
    res.json(scholarships);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
} 