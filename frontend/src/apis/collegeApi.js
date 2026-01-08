import axios from "axios";

const API_BASE = "http://localhost:5173/api";

// Department APIs
export const fetchDepartments = () => axios.get(`${API_BASE}/departments`);
export const getDepartmentById = (id) => axios.get(`${API_BASE}/departments/${id}`);
export const createDepartment = (data) => axios.post(`${API_BASE}/departments`, data);
export const updateDepartment = (id, data) => axios.put(`${API_BASE}/departments/${id}`, data);
export const deleteDepartment = (id) => axios.delete(`${API_BASE}/departments/${id}`);
export const getDepartmentStats = () => axios.get(`${API_BASE}/departments/stats/overview`);

export const enrollStudent = (data) => axios.post(`${API_BASE}/enrollments`, data);
export const fetchEnrollments = () => axios.get(`${API_BASE}/enrollments`);

// Enhanced Enrollment APIs
export const getEnrollmentById = (id) => axios.get(`${API_BASE}/enrollments/${id}`);
export const updateEnrollment = (id, data) => axios.put(`${API_BASE}/enrollments/${id}`, data);
export const deleteEnrollment = (id) => axios.delete(`${API_BASE}/enrollments/${id}`);
export const updateFeePayment = (id, data) => axios.put(`${API_BASE}/enrollments/${id}/fee-payment`, data);
export const getEnrollmentsByDepartment = (departmentId) => axios.get(`${API_BASE}/enrollments/department/${departmentId}`);
export const getFeeStatistics = () => axios.get(`${API_BASE}/enrollments/stats/fees`);

// Faculty Management APIs
export const fetchFaculty = () => axios.get(`${API_BASE}/college-faculty`);
export const createFaculty = (data) => axios.post(`${API_BASE}/college-faculty`, data);
export const updateFaculty = (id, data) => axios.put(`${API_BASE}/college-faculty/${id}`, data);
export const deleteFaculty = (id) => axios.delete(`${API_BASE}/college-faculty/${id}`);
export const getFacultyById = (id) => axios.get(`${API_BASE}/college-faculty/${id}`);
export const getFacultyByDepartment = (departmentId) => axios.get(`${API_BASE}/college-faculty/department/${departmentId}`);

// Enhanced Exam APIs
export const fetchExams = () => axios.get(`${API_BASE}/exams`);
export const getExamById = (id) => axios.get(`${API_BASE}/exams/${id}`);
export const createExam = (data) => axios.post(`${API_BASE}/exams`, data);
export const updateExam = (id, data) => axios.put(`${API_BASE}/exams/${id}`, data);
export const deleteExam = (id) => axios.delete(`${API_BASE}/exams/${id}`);
export const getExamsByDepartment = (departmentId) => axios.get(`${API_BASE}/exams/department/${departmentId}`);
export const getUpcomingExams = () => axios.get(`${API_BASE}/exams/upcoming/list`);
export const getExamStats = () => axios.get(`${API_BASE}/exams/stats/overview`);
export const updateExamStatus = (id, data) => axios.patch(`${API_BASE}/exams/${id}/status`, data);

// Enhanced Result APIs
export const fetchResults = (params) => axios.get(`${API_BASE}/results`, { params });
export const getResultById = (id) => axios.get(`${API_BASE}/results/${id}`);
export const addResult = (data) => axios.post(`${API_BASE}/results`, data);
export const addBulkResults = (data) => axios.post(`${API_BASE}/results/bulk`, data);
export const updateResult = (id, data) => axios.put(`${API_BASE}/results/${id}`, data);
export const deleteResult = (id) => axios.delete(`${API_BASE}/results/${id}`);
export const getResultsByStudent = (studentId) => axios.get(`${API_BASE}/results/student/${studentId}`);
export const getResultsByExam = (examId) => axios.get(`${API_BASE}/results/exam/${examId}`);
export const getResultStats = (params) => axios.get(`${API_BASE}/results/stats`, { params });
export const publishResults = (examId) => axios.patch(`${API_BASE}/results/publish/${examId}`);

// Enhanced Scholarship APIs
export const fetchScholarships = () => axios.get(`${API_BASE}/scholarships`);
export const getScholarshipById = (id) => axios.get(`${API_BASE}/scholarships/${id}`);
export const createScholarship = (data) => axios.post(`${API_BASE}/scholarships`, data);
export const updateScholarship = (id, data) => axios.put(`${API_BASE}/scholarships/${id}`, data);
export const deleteScholarship = (id) => axios.delete(`${API_BASE}/scholarships/${id}`);
export const getScholarshipStats = () => axios.get(`${API_BASE}/scholarships/stats`);
export const getScholarshipsByDepartment = (departmentId) => axios.get(`${API_BASE}/scholarships/department/${departmentId}`);
export const getStudentScholarships = (studentId) => axios.get(`${API_BASE}/scholarships/student/${studentId}`);
export const getEligibleStudents = (scholarshipId) => axios.get(`${API_BASE}/scholarships/${scholarshipId}/eligible-students`);
export const applyForScholarship = (scholarshipId, data) => axios.post(`${API_BASE}/scholarships/${scholarshipId}/apply`, data);
export const reviewApplication = (scholarshipId, applicationId, data) => axios.put(`${API_BASE}/scholarships/${scholarshipId}/applications/${applicationId}/review`, data);
export const awardScholarship = (scholarshipId, data) => axios.post(`${API_BASE}/scholarships/${scholarshipId}/award`, data);
export const updateRecipientStatus = (scholarshipId, recipientId, data) => axios.put(`${API_BASE}/scholarships/${scholarshipId}/recipients/${recipientId}/status`, data);

// Enhanced Timetable APIs
export const fetchLectureSchedules = (params) => axios.get(`${API_BASE}/lecture-schedules`, { params });
export const getLectureScheduleById = (id) => axios.get(`${API_BASE}/lecture-schedules/${id}`);
export const createLectureSchedule = (data) => axios.post(`${API_BASE}/lecture-schedules`, data);
export const updateLectureSchedule = (id, data) => axios.put(`${API_BASE}/lecture-schedules/${id}`, data);
export const deleteLectureSchedule = (id) => axios.delete(`${API_BASE}/lecture-schedules/${id}`);
export const getTimetable = (params) => axios.get(`${API_BASE}/lecture-schedules/timetable/view`, { params });
export const getScheduleConflicts = (params) => axios.get(`${API_BASE}/lecture-schedules/conflicts`, { params });
export const getTimetableStats = (params) => axios.get(`${API_BASE}/lecture-schedules/stats`, { params });
export const getAvailableTimeSlots = (params) => axios.get(`${API_BASE}/lecture-schedules/available-slots`, { params });
export const bulkCreateSchedules = (data) => axios.post(`${API_BASE}/lecture-schedules/bulk`, data);
export const fetchUniqueSubjects = (params) => axios.get(`${API_BASE}/lecture-schedules/unique-subjects`, { params });
export const fetchUniqueCourses = (params) => axios.get(`${API_BASE}/lecture-schedules/unique-courses`, { params });
export const fetchUniqueYears = (params) => axios.get(`${API_BASE}/lecture-schedules/unique-years`, { params });
export const fetchUniqueSections = (params) => axios.get(`${API_BASE}/lecture-schedules/unique-sections`, { params });

// Enhanced Room Management APIs
export const fetchRoomAllocations = (params) => axios.get(`${API_BASE}/room-allocations`, { params });
export const getRoomAllocationById = (id) => axios.get(`${API_BASE}/room-allocations/${id}`);
export const createRoomAllocation = (data) => axios.post(`${API_BASE}/room-allocations`, data);
export const updateRoomAllocation = (id, data) => axios.put(`${API_BASE}/room-allocations/${id}`, data);
export const deleteRoomAllocation = (id) => axios.delete(`${API_BASE}/room-allocations/${id}`);
export const getAvailableRooms = (params) => axios.get(`${API_BASE}/room-allocations/available`, { params });
export const getRoomUtilization = (params) => axios.get(`${API_BASE}/room-allocations/utilization`, { params });

// Enhanced Faculty Subject Mapping APIs
export const fetchFacultySubjectMappings = (params) => axios.get(`${API_BASE}/faculty-subject-mappings`, { params });
export const getFacultySubjectMappingById = (id) => axios.get(`${API_BASE}/faculty-subject-mappings/${id}`);
export const createFacultySubjectMapping = (data) => axios.post(`${API_BASE}/faculty-subject-mappings`, data);
export const updateFacultySubjectMapping = (id, data) => axios.put(`${API_BASE}/faculty-subject-mappings/${id}`, data);
export const deleteFacultySubjectMapping = (id) => axios.delete(`${API_BASE}/faculty-subject-mappings/${id}`);
export const getFacultyWorkload = (facultyId, params) => axios.get(`${API_BASE}/faculty-subject-mappings/faculty/${facultyId}/workload`, { params });
export const getSubjectFaculty = (subjectId, params) => axios.get(`${API_BASE}/faculty-subject-mappings/subject/${subjectId}/faculty`, { params });

export const getAllStudents = () => axios.get(`${API_BASE}/students`);

export const detectScheduleConflicts = () => axios.get(`${API_BASE}/timetable-conflicts`);

export const fetchStudentAttendance = (params) => axios.get(`${API_BASE}/student-attendance`, { params });
export const markStudentAttendance = (data) => axios.post(`${API_BASE}/student-attendance`, data);
export const markBulkStudentAttendance = (data) => axios.post(`${API_BASE}/student-attendance/bulk`, data);
export const getStudentAttendanceStats = (params) => axios.get(`${API_BASE}/student-attendance/stats`, { params });
export const getStudentAttendanceAnalytics = (params) => axios.get(`${API_BASE}/student-attendance/analytics`, { params });
export const getStudentsByClass = (params) => axios.get(`${API_BASE}/student-attendance/students-by-class`, { params });
export const getStudentAttendanceReport = (studentId, params) => axios.get(`${API_BASE}/student-attendance/student/${studentId}/report`, { params });
export const updateStudentAttendance = (id, data) => axios.put(`${API_BASE}/student-attendance/${id}`, data);
export const verifyStudentAttendance = (id, data) => axios.patch(`${API_BASE}/student-attendance/${id}/verify`, data);
export const deleteStudentAttendance = (id) => axios.delete(`${API_BASE}/student-attendance/${id}`);

export const fetchFacultyAttendance = (params) => axios.get(`${API_BASE}/faculty-attendance`, { params });
export const markFacultyAttendance = (data) => axios.post(`${API_BASE}/faculty-attendance`, data);
export const markBulkFacultyAttendance = (data) => axios.post(`${API_BASE}/faculty-attendance/bulk`, data);
export const getFacultyAttendanceStats = (params) => axios.get(`${API_BASE}/faculty-attendance/stats`, { params });
export const getFacultyAttendanceAnalytics = (params) => axios.get(`${API_BASE}/faculty-attendance/analytics`, { params });
export const getFacultyByDepartmentForAttendance = (departmentId, params) => axios.get(`${API_BASE}/faculty-attendance/department/${departmentId}/faculty`, { params });
export const getFacultyAttendanceReport = (facultyId, params) => axios.get(`${API_BASE}/faculty-attendance/faculty/${facultyId}/report`, { params });
export const updateFacultyAttendance = (id, data) => axios.put(`${API_BASE}/faculty-attendance/${id}`, data);
export const updateLeaveApproval = (id, data) => axios.patch(`${API_BASE}/faculty-attendance/${id}/leave-approval`, data);
export const verifyFacultyAttendance = (id, data) => axios.patch(`${API_BASE}/faculty-attendance/${id}/verify`, data);
export const deleteFacultyAttendance = (id) => axios.delete(`${API_BASE}/faculty-attendance/${id}`);

// ...Library...
export const fetchLibraryBooks = () => axios.get(`${API_BASE}/library-books`);
export const addLibraryBook = (data) => axios.post(`${API_BASE}/library-books`, data);
export const deleteLibraryBook = (id) => axios.delete(`${API_BASE}/library-books/${id}`);

export const fetchIssueRecords = () => axios.get(`${API_BASE}/library-issues`);
export const issueBook = (data) => axios.post(`${API_BASE}/library-issues`, data);
export const returnBook = (id, data) => axios.put(`${API_BASE}/library-issues/${id}/return`, data);
export const deleteIssueRecord = (id) => axios.delete(`${API_BASE}/library-issues/${id}`);
export const fetchFines = () => axios.get(`${API_BASE}/library-fines`);
export const addFine = (data) => axios.post(`${API_BASE}/library-fines`, data);
export const deleteFine = (id) => axios.delete(`${API_BASE}/library-fines/${id}`);

// Library Management APIs
export const getLibraryBooks = () => axios.get(`${API_BASE}/library-books`);
export const getLibraryFines = () => axios.get(`${API_BASE}/library-fines`);
export const addLibraryFine = (data) => axios.post(`${API_BASE}/library-fines`, data);
export const updateFinePayment = (fineId, data) => axios.patch(`${API_BASE}/library-fines/${fineId}/payment`, data);
export const waiveFine = (fineId, data) => axios.patch(`${API_BASE}/library-fines/${fineId}/waive`, data);
export const getLibraryIssues = () => axios.get(`${API_BASE}/library-issues`);
export const getLibraryReservations = () => axios.get(`${API_BASE}/library-reservations`);
export const addReservation = (data) => axios.post(`${API_BASE}/library-reservations`, data);
export const updateReservation = (id, data) => axios.patch(`${API_BASE}/library-reservations/${id}`, data);