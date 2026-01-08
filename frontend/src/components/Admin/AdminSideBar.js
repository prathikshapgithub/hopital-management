import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Dropdown, Collapse } from "react-bootstrap";

import "bootstrap-icons/font/bootstrap-icons.css";
import "../../styles/AdminSidebar.css";

const Sidebar = ({ isMinimized, onIconClick }) => {
  const [userName, setUserName] = useState("");
  const [openSections, setOpenSections] = useState([]);
  const location = useLocation();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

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

  const toggleSection = (sectionId) => {
    setOpenSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(s => s !== sectionId)
        : [...prev, sectionId]
    );
  };

  const handleProfileDropdownToggle = (isOpen) => {
    setShowProfileDropdown(isOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem('jwt');
    localStorage.removeItem('isAdmin');
    window.location.href = "/";
  };

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: "bi-speedometer",
      href: '/admin/dashboard',
    },
    {
      id: 'hrms',
      label: 'HRMS',
      icon: "bi-people-fill",
      children: [
        { label: 'Employee Profiles', href: '/admin/dashboard/hrms/profiles' },
        { label: 'Attendance & Biometric', href: '/admin/dashboard/hrms/attendance' },
        { label: 'Leave Management', href: '/admin/dashboard/hrms/leave' },
        { label: 'Payroll Generation', href: '/admin/dashboard/hrms/payroll' },
        { label: 'Role & Department Mapping', href: '/admin/dashboard/hrms/role' },
        { label: 'Contract & Document', href: '/admin/dashboard/hrms/contract' }
      ]
    },
    {
      id: 'college',
      label: 'College Management',
      icon: "bi-mortarboard-fill",
      children: [
        { label: 'Departments', href: '/admin/dashboard/departments' },
        { label: 'Faculty Management', href: '/admin/dashboard/faculty' },
        { label: 'Student Enrollment', href: '/admin/dashboard/enrollments' },
        { label: 'Exams', href: '/admin/dashboard/exams' },
        { label: 'Results', href: '/admin/dashboard/results' },
        { label: 'Scholarships', href: '/admin/dashboard/scholarships' },
        { label: 'Timetable Management', href: '/admin/dashboard/timetable' },
        { label: 'Attendance Management', href: '/admin/dashboard/attendance' },
        { label: 'Library Management', href: '/admin/dashboard/library' }
      ]
    },
    {
      id: 'hostel',
      label: 'Hostel Management',
      icon: "bi-building-fill",
      children: [
        { label: 'Hostels', href: '/admin/dashboard/hostels' },
        { label: 'Hostel Residents', href: '/admin/dashboard/hostel-residents' },
        { label: 'Hostel Leaves', href: '/admin/dashboard/hostel-leaves' },
        { label: 'Hostel Visitors', href: '/admin/dashboard/hostel-visitors' },
        { label: 'Hostel Complaints', href: '/admin/dashboard/hostel-complaints' }
      ]
    },
    {
      id: 'accounts',
      label: 'Accounts & Finance',
      icon: "bi-cash-coin",
      children: [
        { label: 'Accounts', href: '/admin/dashboard/accounts' },
        { label: 'Finance', href: '/admin/dashboard/finance' }
      ]
    },
    {
      id: 'help',
      label: 'Help & Support',
      icon: "bi-info-circle-fill",
      href: '/admin/help-support'
    }
  ];

  const isSectionActive = (item) => {
    if (item.href) {
      return location.pathname === item.href;
    }
    if (item.children) {
      return item.children.some(child => location.pathname === child.href);
    }
    return false;
  };

  return (
    <div
      className={`sidebar h-100 position-fixed d-flex flex-column ${isMinimized ? 'minimized' : ''}`}
      style={{
        backgroundColor: '#fff',
        borderRight: '1px solid #e0e0e0',
        boxShadow: '2px 0 5px rgba(0,0,0,0.05)',
        transition: 'width 0.3s ease-in-out',
        width: isMinimized ? '5rem' : '18rem',
        overflowX: 'hidden',
        top: 0,
        left: 0,
        height: '100vh',
        zIndex: 1000
      }}
    >
      <div className="d-flex align-items-center justify-content-between p-2 border-bottom">
        {!isMinimized && (
          <div className="d-flex align-items-center me-auto">
            <div
              className="d-flex align-items-center justify-content-center me-2"
              style={{
                width: '2rem', height: '2rem', borderRadius: '0.5rem',
                backgroundImage: 'linear-gradient(to right, #2563eb, #1d4ed8)'
              }}
            >
              <i className="bi bi-person-check-fill text-white" style={{ fontSize: '1.25rem' }}></i>
            </div>
            <h2 className="fs-5 fw-semibold text-dark m-0">Admin Panel</h2>
          </div>
        )}
        <button
          className="btn btn-ghost p-0"
          onClick={onIconClick}
          style={{
            backgroundColor: 'transparent',
            color: '#36454F',
            border: 'none',
            fontSize: '1.8rem',
            cursor: 'pointer',
            transition: 'transform 0.3s ease-in-out',
            transform: isMinimized ? 'rotate(0deg)' : 'rotate(180deg)'
          }}
        >
          <i className={isMinimized ? "bi bi-list" : "bi bi-x"}></i>
        </button>
      </div>
      <nav className="flex-grow-1 p-2 overflow-auto">
        <ul className="nav nav-pills flex-column mb-auto">
          {menuItems.map((item) => (
            <li className="nav-item mb-1" key={item.id}>
              {item.children ? (
                <CollapsibleComponent
                  item={item}
                  isMinimized={isMinimized}
                  isOpen={openSections.includes(item.id)}
                  toggleSection={() => toggleSection(item.id)}
                  onIconClick={onIconClick}
                  isSectionActive={isSectionActive(item)}
                />
              ) : (
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    `nav-link text-dark text-start d-flex align-items-center py-2 px-3 rounded ${
                      isActive || (item.id === 'dashboard' && location.pathname === '/admin/dashboard')
                        ? 'active'
                        : ''
                    }`
                  }
                  onClick={isMinimized ? onIconClick : null}
                  style={{ minHeight: '2.5rem' }}
                >
                  <i className={`bi ${item.icon} me-2 fs-5`}></i>
                  {!isMinimized && <span className="flex-grow-1">{item.label}</span>}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {!isMinimized && (
        <div className="p-3 border-top">
          <Dropdown show={showProfileDropdown} onToggle={handleProfileDropdownToggle} drop="up" className="w-100">
            <Dropdown.Toggle
              className="d-flex align-items-center w-100 nav-link text-dark"
              variant="light"
              id="your-profile-dropdown"
            >
              <div
                className="d-flex align-items-center justify-content-center me-3"
                style={{
                  width: '2rem', height: '2rem', borderRadius: '50%',
                  backgroundColor: '#e0e0e0'
                }}
              >
                <i className="bi bi-gear-fill text-muted" style={{ fontSize: '1rem' }}></i>
              </div>
              <div className="flex-grow-1">
                <p className="small fw-medium text-dark mb-0">Your Profile</p>
                <p className="small text-muted mb-0">admin@company.com</p>
              </div>
              <i className="bi bi-chevron-down ms-auto" style={{ fontSize: '0.8rem', fontWeight: 'bold' }}></i>
            </Dropdown.Toggle>

            <Dropdown.Menu className="w-100" style={{ backgroundColor: 'rgba(20, 20, 20, 0.7)', border: 'none' }}>
              <Dropdown.Item as={Link} to="/admin/dashboard/profile" className="text-white" style={{ backgroundColor: 'transparent' }}>
                <i className="bi bi-person me-2"></i>
                Profile
              </Dropdown.Item>
              <Dropdown.Item as={Link} to="/admin/dashboard/settings" className="text-white" style={{ backgroundColor: 'transparent' }}>
                <i className="bi bi-gear me-2"></i>
                Settings
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={handleLogout} className="text-white" style={{ backgroundColor: 'transparent' }}>
                <i className="bi bi-box-arrow-right me-2"></i>
                Logout
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      )}
    </div>
  );
};

const CollapsibleComponent = ({
  item,
  isMinimized,
  isOpen,
  toggleSection,
  onIconClick,
  isSectionActive
}) => {
  return (
    <div>
      <button
        className={`nav-link text-dark text-start d-flex align-items-center py-2 px-3 rounded w-100 ${
          isSectionActive ? 'active' : ''
        }`}
        onClick={() => {
          toggleSection();
          if (isMinimized) onIconClick();
        }}
        style={{ minHeight: '2.5rem' }}
      >
        <i className={`bi ${item.icon} me-2 fs-5`}></i>
        {!isMinimized && (
          <>
            <span className="flex-grow-1">{item.label}</span>
            <i className={`bi bi-chevron-${isOpen ? 'up' : 'down'} ms-2`}></i>
          </>
        )}
      </button>
      {!isMinimized && (
        <Collapse in={isOpen}>
          <div className="ps-4">
            {item.children.map((child, index) => (
              <NavLink
                key={index}
                to={child.href}
                className={({ isActive }) =>
                  `nav-link text-dark text-start d-flex align-items-center py-2 px-3 rounded ${
                    isActive ? 'active' : ''
                  }`
                }
                style={{ minHeight: '2.5rem' }}
              >
                {child.label}
              </NavLink>
            ))}
          </div>
        </Collapse>
      )}
    </div>
  );
};

export default Sidebar;
