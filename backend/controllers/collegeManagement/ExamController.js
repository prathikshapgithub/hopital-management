import Exam from "../../models/collegeManagement/Exam.js";
import Department from "../../models/collegeManagement/CollegeDepartment.js";

// Get all exams with department information
export async function getAllExams(req, res) {
  try {
    const exams = await Exam.find()
      .populate('department', 'name code')
      .sort({ examDate: 1 });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get exam by ID
export async function getExamById(req, res) {
  try {
    const exam = await Exam.findById(req.params.id)
      .populate('department', 'name code');
    if (!exam) {
      return res.status(404).json({ error: "Exam not found" });
    }
    res.json(exam);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Create exam
export async function createExam(req, res) {
  try {
    const {
      examName,
      examCode,
      department,
      course,
      academicYear,
      semester,
      examType,
      subject,
      totalMarks,
      passingMarks,
      examDate,
      startTime,
      endTime,
      duration,
      venue,
      instructions,
      allowedMaterials,
      prohibitedItems,
      examMode,
      examCoordinator,
      invigilators,
      notes
    } = req.body;

    // Check if exam code already exists
    const existingExam = await Exam.findOne({ examCode });
    if (existingExam) {
      return res.status(400).json({ error: "Exam code already exists" });
    }

    // Validate department exists
    const departmentExists = await Department.findById(department);
    if (!departmentExists) {
      return res.status(400).json({ error: "Department not found" });
    }

    // Validate passing marks
    if (passingMarks && totalMarks) {
      const passing = Number(passingMarks);
      const total = Number(totalMarks);
      
      if (isNaN(passing) || isNaN(total)) {
        return res.status(400).json({ error: "Marks must be valid numbers" });
      }
      
      if (passing > total) {
        return res.status(400).json({ error: "Passing marks cannot be greater than total marks" });
      }
      
      if (passing < 0 || total < 0) {
        return res.status(400).json({ error: "Marks cannot be negative" });
      }
    }

    const exam = new Exam({
      examName,
      examCode,
      department,
      course,
      academicYear,
      semester,
      examType,
      subject,
      totalMarks,
      passingMarks,
      examDate,
      startTime,
      endTime,
      duration,
      venue,
      instructions,
      allowedMaterials,
      prohibitedItems,
      examMode,
      examCoordinator,
      invigilators,
      notes
    });

    await exam.save();
    
    const populatedExam = await Exam.findById(exam._id)
      .populate('department', 'name code');
    
    res.status(201).json(populatedExam);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Update exam
export async function updateExam(req, res) {
  try {
    const {
      examName,
      examCode,
      department,
      course,
      academicYear,
      semester,
      examType,
      subject,
      totalMarks,
      passingMarks,
      examDate,
      startTime,
      endTime,
      duration,
      venue,
      instructions,
      allowedMaterials,
      prohibitedItems,
      examMode,
      examCoordinator,
      invigilators,
      status,
      notes
    } = req.body;

    // Check if exam code already exists for other exams
    if (examCode) {
      const existingExam = await Exam.findOne({ examCode, _id: { $ne: req.params.id } });
      if (existingExam) {
        return res.status(400).json({ error: "Exam code already exists" });
      }
    }

    // Validate department exists
    if (department) {
      const departmentExists = await Department.findById(department);
      if (!departmentExists) {
        return res.status(400).json({ error: "Department not found" });
      }
    }

    // Validate passing marks
    if (passingMarks && totalMarks) {
      const passing = Number(passingMarks);
      const total = Number(totalMarks);
      
      if (isNaN(passing) || isNaN(total)) {
        return res.status(400).json({ error: "Marks must be valid numbers" });
      }
      
      if (passing > total) {
        return res.status(400).json({ error: "Passing marks cannot be greater than total marks" });
      }
      
      if (passing < 0 || total < 0) {
        return res.status(400).json({ error: "Marks cannot be negative" });
      }
    }

    const exam = await Exam.findByIdAndUpdate(
      req.params.id,
      {
        examName,
        examCode,
        department,
        course,
        academicYear,
        semester,
        examType,
        subject,
        totalMarks,
        passingMarks,
        examDate,
        startTime,
        endTime,
        duration,
        venue,
        instructions,
        allowedMaterials,
        prohibitedItems,
        examMode,
        examCoordinator,
        invigilators,
        status,
        notes
      },
      { new: true, runValidators: true }
    ).populate('department', 'name code');

    if (!exam) {
      return res.status(404).json({ error: "Exam not found" });
    }

    res.json(exam);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Delete exam
export async function deleteExam(req, res) {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) {
      return res.status(404).json({ error: "Exam not found" });
    }

    // Check if exam is in progress or completed
    if (exam.status === 'In Progress' || exam.status === 'Completed') {
      return res.status(400).json({ 
        error: "Cannot delete exam that is in progress or completed" 
      });
    }

    await Exam.findByIdAndDelete(req.params.id);
    res.json({ message: "Exam deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get exams by department
export async function getExamsByDepartment(req, res) {
  try {
    const { departmentId } = req.params;
    const exams = await Exam.find({ department: departmentId })
      .populate('department', 'name code')
      .sort({ examDate: 1 });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get upcoming exams
export async function getUpcomingExams(req, res) {
  try {
    const upcomingExams = await Exam.find({
      examDate: { $gte: new Date() },
      status: { $in: ['Scheduled'] }
    })
      .populate('department', 'name code')
      .sort({ examDate: 1 })
      .limit(10);
    res.json(upcomingExams);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get exam statistics
export async function getExamStats(req, res) {
  try {
    const totalExams = await Exam.countDocuments();
    const upcomingExams = await Exam.countDocuments({
      examDate: { $gte: new Date() },
      status: 'Scheduled'
    });
    const completedExams = await Exam.countDocuments({
      status: 'Completed'
    });
    const cancelledExams = await Exam.countDocuments({
      status: 'Cancelled'
    });

    const stats = {
      totalExams,
      upcomingExams,
      completedExams,
      cancelledExams,
      activeExams: totalExams - completedExams - cancelledExams
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Update exam status
export async function updateExamStatus(req, res) {
  try {
    const { status } = req.body;
    const exam = await Exam.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('department', 'name code');

    if (!exam) {
      return res.status(404).json({ error: "Exam not found" });
    }

    res.json(exam);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}