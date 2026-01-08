import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line, AreaChart, Area
} from 'recharts';

function AdminDashboardBody() {
  const [totalFaculties, setTotalFaculties] = useState(0);
  const [totalStudents, setTotalStudents] = useState(0);
  const [totalCourse, setTotalCourse] = useState(0);

  useEffect(() => {
    fetch("http://localhost:5173/api/faculty/")
      .then((response) => response.json())
      .then((data) => setTotalFaculties(data.length))
      .catch((error) => console.error("Error fetching faculties:", error));
  }, []);

  useEffect(() => {
    fetch("http://localhost:5173/api/students/")
      .then((response) => response.json())
      .then((data) => setTotalStudents(data.length))
      .catch((error) => console.error("Error fetching students:", error));
  }, []);

  useEffect(() => {
    fetch("http://localhost:5173/api/courses/")
      .then((response) => response.json())
      .then((data) => setTotalCourse(data.length))
      .catch((error) => console.error("Error fetching courses:", error));
  }, []);

  // Dummy data for recent activity log
  const recentActivities = [
    { timestamp: "2 hours ago", user: "John Doe", activity: "New student enrollment", status: "Processed" },
    { timestamp: "5 hours ago", user: "Jane Smith", activity: "Fee payment received", status: "Completed" },
    { timestamp: "1 day ago", user: "Admin", activity: "Course \"Advanced Physics\" updated", status: "Pending Review" },
    { timestamp: "2 days ago", user: "Michael Brown", activity: "New faculty member added", status: "Completed" },
  ];

  // Graph data
  const yearlyAdmissions = [
    { year: '2020', students: 850 },
    { year: '2021', students: 920 },
    { year: '2022', students: 880 },
    { year: '2023', students: 1100 },
    { year: '2024', students: 1175 },
    { year: '2025', students: 1230 },
  ];
  const studentsByDept = [
    { name: 'CSE', value: 320 },
    { name: 'IT', value: 280 },
    { name: 'ECE', value: 240 },
    { name: 'MECH', value: 210 },
    { name: 'CIVIL', value: 150 },
  ];
  const attendanceData = [
    { month: 'Jan', Students: 87, Faculty: 92 },
    { month: 'Feb', Students: 85, Faculty: 91 },
    { month: 'Mar', Students: 82, Faculty: 90 },
    { month: 'Apr', Students: 88, Faculty: 93 },
    { month: 'May', Students: 90, Faculty: 94 },
    { month: 'Jun', Students: 92, Faculty: 95 },
    { month: 'Jul', Students: 85, Faculty: 91 },
    { month: 'Aug', Students: 80, Faculty: 88 },
    { month: 'Sep', Students: 83, Faculty: 90 },
    { month: 'Oct', Students: 87, Faculty: 92 },
    { month: 'Nov', Students: 89, Faculty: 93 },
    { month: 'Dec', Students: 90, Faculty: 94 },
  ];
  const yearlyFee = [
    { year: '2020', fee: 15 },
    { year: '2021', fee: 18 },
    { year: '2022', fee: 17 },
    { year: '2023', fee: 20 },
    { year: '2024', fee: 23 },
    { year: '2025', fee: 25 },
  ];
  const deptColors = ['#6366f1', '#22c55e', '#f59e42', '#f43f5e', '#0ea5e9'];

  // Base card style for glassmorphism (width set to 100% to fill column)
  const baseCardStyle = {
    width: "100%", // Changed to 100% to let column control width
    backdropFilter: "blur(10px)", // Blur effect
    border: "1px solid rgba(255, 255, 255, 0.3)", // Subtle border
    borderRadius: "15px", // Rounded corners
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", // Initial subtle shadow
    transition: "all 0.3s ease", // Smooth transition for hover effects
  };

  const cardHoverStyle = {
    transform: "scale(1.03)", // Slightly enlarge on hover
    boxShadow: "0 8px 12px rgba(0, 0, 0, 0.2)", // More prominent shadow on hover
  };

  return (
    <div className="container-fluid" style={{ minHeight: "100vh", color: "#333" }}>
      {/* Dashboard Cards */}
      <div className="row justify-content-evenly g-4 p-4">
        {/* Students Card */}
        <div className="col-12 col-sm-6 col-md-6 col-lg-3 d-flex justify-content-center">
          <Card
            className="m-0 p-3 text-dark"
            style={{
              ...baseCardStyle,
              backgroundImage: "linear-gradient(to right, rgba(138, 121, 248, 0.7) 0%, rgba(160, 140, 255, 0.7) 100%)"
            }}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, baseCardStyle)}
          >
            <Card.Body className="d-flex flex-column align-items-start">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-people fs-2 me-2" style={{ color: "#8A79F8" }}></i>
                <span className="fw-bold fs-5" style={{ color: "#333" }}>Students</span>
              </div>
              <ul className="mb-0 ps-3" style={{ color: "#333", fontSize: "1.1rem", width: "100%" }}>
                <li className="d-flex justify-content-between align-items-center">
                  <span>Current Students</span>
                  <span className="fw-bold">1200</span>
                </li>
                <li className="d-flex justify-content-between align-items-center">
                  <span>Passed Out Students</span>
                  <span className="fw-bold">800</span>
                </li>
              </ul>
            </Card.Body>
          </Card>
        </div>

        {/* Faculty Card */}
        <div className="col-12 col-sm-6 col-md-6 col-lg-3 d-flex justify-content-center">
          <Card
            className="m-0 p-3 text-dark"
            style={{
              ...baseCardStyle,
              backgroundImage: "linear-gradient(to right, rgba(94, 138, 255, 0.7) 0%, rgba(130, 170, 255, 0.7) 100%)"
            }}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, baseCardStyle)}
          >
            <Card.Body className="d-flex flex-column align-items-start">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-person-badge fs-2 me-2" style={{ color: "#5E8AFF" }}></i>
                <span className="fw-bold fs-5" style={{ color: "#333" }}>Faculty</span>
              </div>
              <ul className="mb-0 ps-3" style={{ color: "#333", fontSize: "1.1rem", width: "100%" }}>
                <li className="d-flex justify-content-between align-items-center">
                  <span>Active Faculty</span>
                  <span className="fw-bold">75</span>
                </li>
                <li className="d-flex justify-content-between align-items-center">
                  <span>Former Faculty</span>
                  <span className="fw-bold">20</span>
                </li>
              </ul>
            </Card.Body>
          </Card>
        </div>

        {/* Events Card */}
        <div className="col-12 col-sm-6 col-md-6 col-lg-3 d-flex justify-content-center">
          <Card
            className="m-0 p-3 text-dark"
            style={{
              ...baseCardStyle,
              backgroundImage: "linear-gradient(to right, rgba(100, 200, 180, 0.7) 0%, rgba(120, 220, 200, 0.7) 100%)"
            }}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, baseCardStyle)}
          >
            <Card.Body className="d-flex flex-column align-items-start">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-calendar-event fs-2 me-2" style={{ color: "#64C8B4" }}></i>
                <span className="fw-bold fs-5" style={{ color: "#333" }}>Events</span>
              </div>
              <ul className="mb-0 ps-3" style={{ color: "#333", fontSize: "1.1rem", width: "100%" }}>
                <li className="d-flex justify-content-between align-items-center">
                  <span>Upcoming Events</span>
                  <span className="fw-bold">5</span>
                </li>
                <li className="d-flex justify-content-between align-items-center">
                  <span>Past Events</span>
                  <span className="fw-bold">32</span>
                </li>
              </ul>
            </Card.Body>
          </Card>
        </div>

        {/* Complaints Card */}
        <div className="col-12 col-sm-6 col-md-6 col-lg-3 d-flex justify-content-center">
          <Card
            className="m-0 p-3 text-dark"
            style={{
              ...baseCardStyle,
              backgroundImage: "linear-gradient(to right, rgba(255, 180, 80, 0.7) 0%, rgba(255, 210, 100, 0.7) 100%)"
            }}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, baseCardStyle)}
          >
            <Card.Body className="d-flex flex-column align-items-start">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-exclamation-triangle fs-2 me-2" style={{ color: "#FFB450" }}></i>
                <span className="fw-bold fs-5" style={{ color: "#333" }}>Complaints</span>
              </div>
              <ul className="mb-0 ps-3" style={{ color: "#333", fontSize: "1.1rem", width: "100%" }}>
                <li className="d-flex justify-content-between align-items-center">
                  <span>Open Complaints</span>
                  <span className="fw-bold">14</span>
                </li>
                <li className="d-flex justify-content-between align-items-center">
                  <span>Closed Complaints</span>
                  <span className="fw-bold">56</span>
                </li>
              </ul>
            </Card.Body>
          </Card>
        </div>
      </div>

      {/* Duplicate Cards Row: Yearly Student Admissions and Students by Department */}
      <div className="row justify-content-evenly g-4 p-4">
        <div className="col-12 col-sm-6 col-md-6 col-lg-4 d-flex justify-content-center">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 flex flex-column align-items-center" style={{ width: '100%', minWidth: 420, maxWidth: 600 }}>
            <div className="text-lg font-semibold text-gray-800 mb-1">Yearly Student Admissions</div>
            <div className="text-sm text-gray-400 mb-3">Admissions trend (2020–2025)</div>
            <div style={{ width: '120%', height: 260 }}>
              <ResponsiveContainer width="120%" height={260}>
                <BarChart data={yearlyAdmissions}>
                  <defs>
                    <linearGradient id="admissionsGradientCard" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#f0abfc" stopOpacity={0.7} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="students" fill="url(#admissionsGradientCard)" radius={[8, 8, 0, 0]} name="Admissions" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-6 col-lg-4 d-flex justify-content-center">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 flex flex-column align-items-center" style={{ width: '100%', minWidth: 420, maxWidth: 600 }}>
            <div className="text-lg font-semibold text-gray-800 mb-1">Students by Department</div>
            <div className="text-sm text-gray-400 mb-3">Current distribution</div>
            <div style={{ width: 260, height: 260 }}>
              <PieChart width={260} height={260}>
                <Pie
                  data={studentsByDept}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  innerRadius={50}
                  label
                >
                  {studentsByDept.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={deptColors[idx % deptColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </div>
            {/* Custom Legend */}
            <div
              className="flex justify-center items-center gap-6 mt-2"
              style={{ flexWrap: "wrap", width: "100%" }}
            >
              {studentsByDept.map((entry, idx) => (
                <div
                  key={entry.name}
                  className="flex items-center gap-1 text-sm"
                  style={{ minWidth: 60, justifyContent: "center" }}
                >
                  <span
                    className="inline-block w-3 h-3 rounded-full"
                    style={{ backgroundColor: deptColors[idx % deptColors.length] }}
                  ></span>
                  <span
                    className="font-medium"
                    style={{ color: deptColors[idx % deptColors.length] }}
                  >
                    {entry.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Duplicate Cards Row: Monthly Average Attendance and Yearly Fee Collection */}
      <div className="row justify-content-evenly g-4 p-4">
        <div className="col-12 col-sm-6 col-md-6 col-lg-4 d-flex justify-content-center">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 flex flex-column align-items-center" style={{ width: '100%', minWidth: 420, maxWidth: 600 }}>
            <div className="text-lg font-semibold text-gray-800 mb-1">Monthly Average Attendance</div>
            <div className="text-sm text-gray-400 mb-3">Attendance % (Jan–Dec)</div>
            <div style={{ width: '120%', height: 260 }}>
              <ResponsiveContainer width="120%" height={260}>
                <LineChart data={attendanceData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[70, 100]} tickFormatter={v => `${v}%`} />
                  <Tooltip formatter={v => `${v}%`} />
                  <Legend verticalAlign="top" align="right" iconType="circle" />
                  <Line type="monotone" dataKey="Students" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="Faculty" stroke="#22c55e" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-6 col-lg-4 d-flex justify-content-center">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 flex flex-column align-items-center" style={{ width: '100%', minWidth: 420, maxWidth: 600 }}>
            <div className="text-lg font-semibold text-gray-800 mb-1">Yearly Fee Collection (in Lakhs)</div>
            <div className="text-sm text-gray-400 mb-3">Fee trend (2020–2025)</div>
            <div style={{ width: '120%', height: 260 }}>
              <ResponsiveContainer width="120%" height={260}>
                <AreaChart data={yearlyFee} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorFeeCard" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e42" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#f59e42" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip formatter={v => `${v} L`} />
                  <Legend verticalAlign="top" align="right" iconType="circle" />
                  <Area type="monotone" dataKey="fee" stroke="#f59e42" fillOpacity={1} fill="url(#colorFeeCard)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Graphs Grid */}
      <div className="w-full">
        {/* Remove duplicate Monthly Average Attendance and Yearly Fee Collection graphs from here */}
      </div>

      {/* Recent Activity Log Section */}
      <div className="m-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="m-0" style={{ color: "#333" }}>Recent Activity Log</h4>
          <Link to="#" style={{ color: "#5E8AFF", textDecoration: "none" }}>View All Activities <i className="bi bi-arrow-right"></i></Link>
        </div>
        <div className="table-responsive shadow-sm rounded-lg" style={{ backgroundColor: "rgba(255, 255, 255, 0.1)", backdropFilter: "blur(5px)", borderRadius: "10px", border: "1px solid rgba(255, 255, 255, 0.2)" }}>
          <table className="table table-hover mb-0">
            <thead style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}>
              <tr>
                <th scope="col" style={{ color: "#333" }}>Timestamp</th>
                <th scope="col" style={{ color: "#333" }}>User</th>
                <th scope="col" style={{ color: "#333" }}>Activity</th>
                <th scope="col" style={{ color: "#333" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentActivities.map((activity, index) => (
                <tr key={index}>
                  <td style={{ color: "#555" }}>{activity.timestamp}</td>
                  <td style={{ color: "#555" }}>{activity.user}</td>
                  <td style={{ color: "#555" }}>{activity.activity}</td>
                  <td>
                    <span className={`badge ${
                      activity.status === "Processed" ? "bg-primary" :
                      activity.status === "Completed" ? "bg-success" :
                      "bg-warning text-dark"
                    }`}>{activity.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboardBody;