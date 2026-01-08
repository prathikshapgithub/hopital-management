import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';


import LandingPage from './components/LandingPage';
import AdminFacultyLogin from './components/AdminFacultyLogin';
import StudentLogin from './components/StudentLogin';

import AdminDashboard from './components/Admin/AdminDashboard';
import AdminBody from "./components/Admin/AdminDashboardBody";
import AdminHelpAndSupport from './components/AdminHelpAndSupport';


import FacultyDashboard from './components/Faculty/FacultyDashboard';
import ManageAttendance from './components/Faculty/ManageAttendance';
import ViewStudent from './components/Faculty/ViewStudent';
import FacultyManageProfile from './components/Faculty/ManageProfile';
import FacultyHelpAndSupport from './components/FacultyHelpAndSupport';

import StudentDashboard from './components/Student/StudentDashboard';
import StudentManageProfile from './components/Student/ManageProfile';
import ViewAttendance from './components/Student/ViewAttendance';
import StudentHelpAndSupport from './components/StudentHelpAndSupport';

import Unauthorised from './components/Unauthorised';
import HostelPage from './components/HostelManagement/Hostel/HostelPage';
import RoomPage from './components/HostelManagement/Room/RoomPage';
import LeavePage from './components/HostelManagement/Leave/LeavePage';
import VisitorPage from './components/HostelManagement/Visitor/VisitorPage';
import ComplaintPage from './components/HostelManagement/Complaint/ComplaintPage';
import HostelResidentsPage from './components/HostelManagement/HostelResidents/HostelResidentsPage';
import DepartmentPage from './components/CollegeManagement/Department/DepartmentPage';
import FacultyPage from './components/CollegeManagement/Faculty/FacultyPage';
import EnrollmentPage from './components/CollegeManagement/Enrollment/EnrollmentPage';

// Add these imports at the top with other imports
import ExamPage from './components/CollegeManagement/ExamResult/ExamPage';
import ResultPage from './components/CollegeManagement/ExamResult/ResultPage';
import ScholarshipPage from './components/CollegeManagement/Scholarship/ScholarshipPage';
import TimetablePage from './components/CollegeManagement/Timetable/TimetablePage';
import AttendancePage from './components/CollegeManagement/Attendance/AttendancePage';
import LibraryPage from './components/CollegeManagement/Library/LibraryPage';
// import HRMSPage from './components/HRMS/HRMSPage';
import EmployeeProfilesSection from './components/HRMS/EmployeeProfilesSection';
import AttendanceSection from './components/HRMS/AttendanceSection';
import LeaveManagementSection from './components/HRMS/LeaveManagementSection';
import PayrollSection from './components/HRMS/PayrollSection';
import RoleDepartmentSection from './components/HRMS/RoleDepartmentSection';
import ContractDocumentSection from './components/HRMS/ContractDocumentSection';
import AccountsPage from './components/AccountsFinance/AccountsPage';
import FinancePage from './components/AccountsFinance/FinancePage';



function App() {


  const LoggedIn = ({ element }) => {
    const isAuthenticated = localStorage.getItem('jwt');
    if (isAuthenticated) {
      const isAdmin = JSON.parse(localStorage.getItem('isAdmin'));
      const isStudent = JSON.parse(localStorage.getItem('isStudent'));
      if (isAdmin) {
        return <Navigate to="/admin/dashboard" replace />;
      } else if (isStudent) {
        return <Navigate to="/student/dashboard" replace />;
      } else {
        return <Navigate to="/faculty/dashboard" replace />;
      }
    } else {
      return element;
    }
  };


  const PrivateRoute = ({ element }) => {
    const isAuthenticated = localStorage.getItem('jwt');
    const isAdmin = JSON.parse(localStorage.getItem('isAdmin'));
    const isStudent = JSON.parse(localStorage.getItem('isStudent'));

    if (!isAuthenticated) {
      return <Unauthorised />;
    }

    if (isAdmin && window.location.pathname.startsWith('/admin')) {
      return element;
    } else if (!isAdmin && !isStudent && window.location.pathname.startsWith('/faculty')) {
      return element;
    } else if (!isAdmin && isStudent && window.location.pathname.startsWith('/student')) {
      return element;
    } else {
      return <Unauthorised />;
    }
  };


  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<LoggedIn element={<LandingPage />} />}
        />
        <Route
          path="/admin-faculty/login"
          element={<LoggedIn element={<AdminFacultyLogin />} />}
        />
        <Route
          path="/student/login"
          element={<LoggedIn element={<StudentLogin />} />}
        />


        <Route
          path="/admin/dashboard"
          element={<PrivateRoute element={<AdminDashboard />} />}
        >
          <Route index element={<AdminBody />} />
          <Route path="hostels" element={<HostelPage />} />
          <Route path="hostel-residents" element={<HostelResidentsPage />} />
          <Route path="rooms/:hostelId" element={<RoomPage />} />
          <Route path="hostel-leaves" element={<LeavePage />} />
          <Route path="hostel-visitors" element={<VisitorPage />} />
          <Route path="hostel-complaints" element={<ComplaintPage />} />
          <Route path="departments" element={<DepartmentPage />} />
          <Route path="faculty" element={<FacultyPage />} />
          <Route path="enrollments" element={<EnrollmentPage />} />
          <Route path="exams" element={<ExamPage />} />
          <Route path="results" element={<ResultPage />} />
          <Route path="/admin/dashboard/scholarships" element={<ScholarshipPage />} />
          <Route path="/admin/dashboard/timetable" element={<TimetablePage />} />
          <Route path="/admin/dashboard/attendance" element={<AttendancePage />} />
          <Route path="/admin/dashboard/library" element={<LibraryPage />} />
          {/* <Route path="/admin/dashboard/hrms" element={<HRMSPage />} /> */}
          <Route path="/admin/dashboard/hrms/profiles" element={<EmployeeProfilesSection />} />
          <Route path="/admin/dashboard/hrms/attendance" element={<AttendanceSection />} />
          <Route path="/admin/dashboard/hrms/leave" element={<LeaveManagementSection />} />
          <Route path="/admin/dashboard/hrms/payroll" element={<PayrollSection />} />
          <Route path="/admin/dashboard/hrms/role" element={<RoleDepartmentSection />} />
          <Route path="/admin/dashboard/hrms/contract" element={<ContractDocumentSection />} />
          <Route path="/admin/dashboard/accounts" element={<AccountsPage />} />
          <Route path="/admin/dashboard/finance" element={<FinancePage />} />
        </Route>
        <Route
          path='/admin/help-support'
          element={<PrivateRoute element={<AdminHelpAndSupport />} />}
        />


        <Route
          path="/faculty/dashboard"
          element={<PrivateRoute element={<FacultyDashboard />} />}
        />
        <Route
          path='/faculty/dashboard/manage-attendance'
          element={<PrivateRoute element={<ManageAttendance />} />}
        />
        <Route
          path='/faculty/dashboard/view-students'
          element={<PrivateRoute element={<ViewStudent />} />}
        />
        <Route
          path='/faculty/dashboard/manage-profile'
          element={<PrivateRoute element={<FacultyManageProfile />} />}
        />
        <Route
          path='/faculty/help-support'
          element={<PrivateRoute element={<FacultyHelpAndSupport />} />}
        />


        <Route
          path="/student/dashboard"
          element={<PrivateRoute element={<StudentDashboard />} />}
        />
        <Route
          path="/student/dashboard/manage-profile"
          element={<PrivateRoute element={<StudentManageProfile />} />}
        />
        <Route
          path="/student/dashboard/view-attendance"
          element={<PrivateRoute element={<ViewAttendance />} />}
        />
        <Route
          path="/student/help-support"
          element={<PrivateRoute element={<StudentHelpAndSupport />} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
