import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SideBar from "./AdminSideBar";
import { jwtDecode } from "jwt-decode";

const AdminDashboard = () => {
  const location = useLocation();
  const [userName, setUserName] = useState("");
  const [isSidebarMinimized, setIsSidebarMinimized] = useState(false);
  
  const toggleSidebar = () => {
    setIsSidebarMinimized(prevState => !prevState);
  };

  // Function to determine the title based on the current path
  const getPageTitle = () => {
    const path = location.pathname;
    
    if (path.includes('/departments')) return "Departments";
    if (path.includes('/hostels')) return "Hostels";
    if (path.includes('/rooms')) return "Rooms";
    if (path.includes('/hostel-leaves')) return "Hostel Leaves";
    if (path.includes('/hostel-visitors')) return "Hostel Visitors";
    if (path.includes('/hostel-complaints')) return "Hostel Complaints";
    if (path.includes('/enrollments')) return "Enrollments";
    if (path.includes('/exams')) return "Exams"; // Add this line for Exams page
    if (path.includes('/results')) return "Results"; // Add this line for Results page
    if (path.includes('/exam-results')) return "Exam Results";
    
    return "Admin Dashboard"; // Default title
  };

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (token) {
      const decodedToken = jwtDecode(token);
      const { id } = decodedToken;
      fetchAdminData(id);
    }
  }, []);

  const fetchAdminData = async (id) => {
    try {
      const response = await fetch(`http://localhost:5173/api/admin/${id}`);
      if (response.ok) {
        const adminData = await response.json();
        setUserName(adminData.name);
      } else {
        console.error('Failed to fetch admin data');
      }
    } catch (error) {
      console.error('Error fetching admin data:', error.message);
    }
  };

  return (
    <div
      className="d-flex"
      style={{
        backgroundImage: "linear-gradient(to right,rgb(255, 255, 255) 20%, #B2EBF2 100%)",
        minHeight: "100vh",
        color: "#36454F" // Default text color for the page content
      }}
    >
      {/* SideBar component is now fixed, no need for a wrapping div with flexShrink */}
      <SideBar isMinimized={isSidebarMinimized} onIconClick={toggleSidebar} />

      {/* Main content area: adjust margin-left dynamically */}
      <div
        className="flex-grow-1 d-flex flex-column"
        style={{
          marginLeft: isSidebarMinimized ? '5rem' : '18rem', // Dynamic margin based on sidebar width
          transition: 'margin-left 0.3s ease-in-out', // Smooth transition for margin
          width: '100%' // Ensure it takes full width of remaining space
        }}
      >
        <div className="d-flex justify-content-between align-items-center p-3 " style={{  backgroundImage: "linear-gradient(to right,rgb(255, 255, 255) 20%, #B2EBF2 100%)", // Gradient for navbar
             }}> {/* Adjusted border color for light background */}
          <div className="d-flex align-items-center">
            <h3 className="m-0 me-3" style={{ color: "#36454F" }}>{getPageTitle()}</h3> {/* Dark text for title */}
            <p className="m-0" style={{ color: "#5F6B76" }}>Welcome back, Admin!</p> {/* Slightly lighter dark text */}
          </div>
          <div className="d-flex align-items-center">
            <div className="input-group me-3" style={{ width: "250px" }}>
              <span className="input-group-text bg-transparent border-0" id="search-addon" style={{ color: "#36454F" }}> {/* Dark icon */}
                <i className="bi bi-search"></i>
              </span>
              <input type="search" className="form-control rounded" placeholder="Search..." aria-label="Search" aria-describedby="search-addon" style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)', border: '1px solid rgba(0,0,0,0.1)' }}/> {/* Translucent input */}
            </div>
          </div>
        </div>

        <div className="flex-grow-1 p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;