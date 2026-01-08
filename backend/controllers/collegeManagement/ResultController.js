import Result from "../../models/collegeManagement/Result.js";
import Exam from "../../models/collegeManagement/Exam.js";
import Enrollment from "../../models/collegeManagement/Enrollment.js";
import CollegeDepartment from "../../models/collegeManagement/CollegeDepartment.js";

// Get all results with populated data
export async function getAllResults(req, res) {
  try {
    const { 
      department, 
      semester, 
      examType, 
      status, 
      isPublished,
      page = 1, 
      limit = 20,
      search 
    } = req.query;

    const query = {};
    
    if (department) query.department = department;
    if (semester) query.semester = semester;
    if (examType) query.examType = examType;
    if (status) query.resultStatus = status;
    if (isPublished !== undefined) query.isPublished = isPublished === 'true';
    
    if (search) {
      query.$or = [
        { studentName: { $regex: search, $options: 'i' } },
        { studentId: { $regex: search, $options: 'i' } },
        { examName: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    
    const results = await Result.find(query)
      .populate('student', 'studentName studentId email')
      .populate('department', 'name')
      .populate('exam', 'examName examType subject totalMarks passingMarks')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Result.countDocuments(query);

    res.json({
      data: results,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(total / limit),
        totalResults: total
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get result by ID
export async function getResultById(req, res) {
  try {
    const result = await Result.findById(req.params.id)
      .populate('student', 'studentName studentId email phone department course academicYear')
      .populate('department', 'name')
      .populate('exam', 'examName examType subject totalMarks passingMarks examDate');
    
    if (!result) {
      return res.status(404).json({ error: "Result not found" });
    }
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Add single result
export async function addResult(req, res) {
  try {
    const {
      studentId,
      examId,
      obtainedMarks,
      evaluatedBy,
      remarks
    } = req.body;

    console.log("Received single result request:", { studentId, examId, obtainedMarks });

    // Validate required fields
    if (!studentId || !examId || !obtainedMarks || !evaluatedBy?.name) {
      return res.status(400).json({ error: "Missing required fields (studentId, examId, obtainedMarks, or evaluator name)" });
    }

    // Validate student exists
    const student = await Enrollment.findOne({ studentId });
    if (!student) {
      console.log("Student not found:", studentId);
      return res.status(400).json({ error: "Student not found" });
    }

    console.log("Found student:", student.studentName);

    // Validate exam exists
    const exam = await Exam.findById(examId);
    if (!exam) {
      console.log("Exam not found:", examId);
      return res.status(400).json({ error: "Exam not found" });
    }

    console.log("Found exam:", exam.examName);

    // Check if result already exists for this student and exam
    const existingResult = await Result.findOne({ 
      student: student._id, 
      exam: examId 
    });
    
    if (existingResult) {
      console.log("Result already exists for student and exam");
      return res.status(400).json({ error: "Result already exists for this student and exam" });
    }

    // Validate marks
    if (obtainedMarks > exam.totalMarks) {
      console.log("Marks exceed total:", obtainedMarks, ">", exam.totalMarks);
      return res.status(400).json({ error: "Obtained marks cannot exceed total marks" });
    }

    const resultData = {
      student: student._id,
      studentName: student.studentName,
      studentId: student.studentId,
      department: student.department,
      course: student.course,
      academicYear: student.academicYear,
      semester: exam.semester,
      exam: exam._id,
      examName: exam.examName,
      examType: exam.examType,
      subject: exam.subject,
      totalMarks: exam.totalMarks,
      obtainedMarks: parseInt(obtainedMarks),
      passingMarks: exam.passingMarks,
      examDate: exam.examDate,
      evaluatedBy: {
        name: evaluatedBy.name,
        facultyId: evaluatedBy.facultyId || "",
        email: evaluatedBy.email || ""
      },
      remarks: remarks || ""
    };

    console.log("Creating result with data:", resultData);

    const result = new Result(resultData);
    await result.save();

    console.log("Result saved successfully:", result._id);

    // Populate the result before sending response
    const populatedResult = await Result.findById(result._id)
      .populate('student', 'studentName studentId email')
      .populate('department', 'name')
      .populate('exam', 'examName examType subject');

    console.log("Sending populated result response");

    res.status(201).json(populatedResult);
  } catch (error) {
    console.error("Error in addResult:", error);
    res.status(400).json({ error: error.message });
  }
}

// Add bulk results
export async function addBulkResults(req, res) {
  try {
    const { results, examId } = req.body;

    console.log("Received bulk results request:", { resultsCount: results?.length, examId });

    if (!Array.isArray(results) || results.length === 0) {
      return res.status(400).json({ error: "Results array is required" });
    }

    // Validate exam exists
    const exam = await Exam.findById(examId);
    if (!exam) {
      return res.status(400).json({ error: "Exam not found" });
    }

    console.log("Found exam:", exam.examName);

    const processedResults = [];
    const errors = [];

    for (const resultData of results) {
      try {
        const { studentId, obtainedMarks, evaluatedBy, remarks } = resultData;

        console.log("Processing result for student:", studentId);

        // Validate required fields
        if (!studentId || !obtainedMarks || !evaluatedBy?.name) {
          errors.push({ studentId, error: "Missing required fields (studentId, obtainedMarks, or evaluator name)" });
          continue;
        }

        // Validate student exists
        const student = await Enrollment.findOne({ studentId });
        if (!student) {
          console.log("Student not found:", studentId);
          errors.push({ studentId, error: "Student not found" });
          continue;
        }

        console.log("Found student:", student.studentName);

        // Check if result already exists
        const existingResult = await Result.findOne({ 
          student: student._id, 
          exam: examId 
        });
        
        if (existingResult) {
          console.log("Result already exists for student:", studentId);
          errors.push({ studentId, error: "Result already exists" });
          continue;
        }

        // Validate marks
        if (obtainedMarks > exam.totalMarks) {
          console.log("Marks exceed total for student:", studentId);
          errors.push({ studentId, error: "Obtained marks exceed total marks" });
          continue;
        }

        const result = new Result({
          student: student._id,
          studentName: student.studentName,
          studentId: student.studentId,
          department: student.department,
          course: student.course,
          academicYear: student.academicYear,
          semester: exam.semester,
          exam: exam._id,
          examName: exam.examName,
          examType: exam.examType,
          subject: exam.subject,
          totalMarks: exam.totalMarks,
          obtainedMarks: parseInt(obtainedMarks),
          passingMarks: exam.passingMarks,
          examDate: exam.examDate,
          evaluatedBy: {
            name: evaluatedBy.name,
            facultyId: evaluatedBy.facultyId || "",
            email: evaluatedBy.email || ""
          },
          remarks: remarks || ""
        });

        await result.save();
        console.log("Successfully saved result for student:", studentId);
        processedResults.push(result);
      } catch (error) {
        console.error("Error processing result for student:", resultData.studentId, error);
        errors.push({ studentId: resultData.studentId, error: error.message });
      }
    }

    console.log("Bulk processing complete:", { 
      processed: processedResults.length, 
      errors: errors.length 
    });

    res.status(201).json({
      success: processedResults.length,
      errors,
      message: `Successfully processed ${processedResults.length} results`
    });
  } catch (error) {
    console.error("Bulk results error:", error);
    res.status(400).json({ error: error.message });
  }
}

// Update result
export async function updateResult(req, res) {
  try {
    const { obtainedMarks, evaluatedBy, remarks, isPublished, isVerified } = req.body;
    
    const result = await Result.findById(req.params.id);
    if (!result) {
      return res.status(404).json({ error: "Result not found" });
    }

    // Validate marks if being updated
    if (obtainedMarks !== undefined) {
      if (obtainedMarks > result.totalMarks) {
        return res.status(400).json({ error: "Obtained marks cannot exceed total marks" });
      }
      result.obtainedMarks = obtainedMarks;
    }

    if (evaluatedBy) result.evaluatedBy = evaluatedBy;
    if (remarks !== undefined) result.remarks = remarks;
    if (isPublished !== undefined) {
      result.isPublished = isPublished;
      if (isPublished) result.publishedDate = new Date();
    }
    if (isVerified !== undefined) result.isVerified = isVerified;

    await result.save();

    const updatedResult = await Result.findById(result._id)
      .populate('student', 'studentName studentId email')
      .populate('department', 'name')
      .populate('exam', 'examName examType subject');

    res.json(updatedResult);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Delete result
export async function deleteResult(req, res) {
  try {
    const result = await Result.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ error: "Result not found" });
    }
    res.json({ message: "Result deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get results by student
export async function getResultsByStudent(req, res) {
  try {
    const { studentId } = req.params;
    
    const student = await Enrollment.findOne({ studentId });
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    const results = await Result.find({ student: student._id })
      .populate('exam', 'examName examType subject examDate')
      .populate('department', 'name')
      .sort({ examDate: -1 });

    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get results by exam
export async function getResultsByExam(req, res) {
  try {
    const { examId } = req.params;
    
    const exam = await Exam.findById(examId);
    if (!exam) {
      return res.status(404).json({ error: "Exam not found" });
    }

    const results = await Result.find({ exam: examId })
      .populate('student', 'studentName studentId email')
      .populate('department', 'name')
      .sort({ obtainedMarks: -1 });

    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get result statistics
export async function getResultStats(req, res) {
  try {
    const { department, semester, examType } = req.query;
    
    const query = {};
    if (department) query.department = department;
    if (semester) query.semester = semester;
    if (examType) query.examType = examType;

    const results = await Result.find(query);
    
    const stats = {
      totalResults: results.length,
      passCount: results.filter(r => r.resultStatus === 'Pass').length,
      failCount: results.filter(r => r.resultStatus === 'Fail').length,
      supplementaryCount: results.filter(r => r.resultStatus === 'Supplementary').length,
      averagePercentage: results.length > 0 ? 
        (results.reduce((sum, r) => sum + r.percentage, 0) / results.length).toFixed(2) : 0,
      gradeDistribution: {
        'A+': results.filter(r => r.grade === 'A+').length,
        'A': results.filter(r => r.grade === 'A').length,
        'B+': results.filter(r => r.grade === 'B+').length,
        'B': results.filter(r => r.grade === 'B').length,
        'C+': results.filter(r => r.grade === 'C+').length,
        'C': results.filter(r => r.grade === 'C').length,
        'D': results.filter(r => r.grade === 'D').length,
        'F': results.filter(r => r.grade === 'F').length
      }
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Publish results
export async function publishResults(req, res) {
  try {
    const { examId } = req.params;
    
    const exam = await Exam.findById(examId);
    if (!exam) {
      return res.status(404).json({ error: "Exam not found" });
    }

    const results = await Result.find({ exam: examId });
    if (results.length === 0) {
      return res.status(400).json({ error: "No results found for this exam" });
    }

    // Update all results to published
    await Result.updateMany(
      { exam: examId },
      { 
        isPublished: true, 
        publishedDate: new Date() 
      }
    );

    res.json({ 
      message: `${results.length} results published successfully`,
      publishedCount: results.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}