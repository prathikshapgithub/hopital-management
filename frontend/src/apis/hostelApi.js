import axios from "axios";

const API_BASE = "http://localhost:5173/api";

export const fetchHostels = () => axios.get(`${API_BASE}/hostels`);
export const createHostel = (data) => axios.post(`${API_BASE}/hostels`, data);
export const updateHostel = (id, data) => axios.put(`${API_BASE}/hostels/${id}`, data);
export const deleteHostel = (id) => axios.delete(`${API_BASE}/hostels/${id}`);
export const fetchRooms = (hostelId) => axios.get(`${API_BASE}/rooms/${hostelId}`);
export const createRoom = (data) => axios.post(`${API_BASE}/rooms`, data);
export const deleteRoom = (id) => axios.delete(`${API_BASE}/rooms/${id}`);
export const assignStudentToRoom = (data) => axios.post(`${API_BASE}/rooms/assign`, data);
export const removeStudentFromRoom = (data) => axios.post(`${API_BASE}/rooms/remove`, data);
export const applyLeave = (data) => axios.post(`${API_BASE}/hostel-leaves`, data);
export const fetchLeaves = () => axios.get(`${API_BASE}/hostel-leaves`);
export const updateLeaveStatus = (id, status) => axios.put(`${API_BASE}/hostel-leaves/${id}`, { status });
export const deleteLeave = (id) => axios.delete(`${API_BASE}/hostel-leaves/${id}`);
export const logVisitor = (data) => axios.post(`${API_BASE}/hostel-visitors`, data);
export const fetchVisitors = (studentId) => axios.get(`${API_BASE}/hostel-visitors/${studentId}`);
export const updateVisitorOutTime = (id, outTime) => axios.put(`${API_BASE}/hostel-visitors/${id}/out`, { outTime });
export const createComplaint = (data) => axios.post(`${API_BASE}/hostel-complaints`, data);
export const fetchComplaints = () => axios.get(`${API_BASE}/hostel-complaints`);
export const updateComplaintStatus = (id, status) => axios.put(`${API_BASE}/hostel-complaints/${id}`, { status });

// Hostel Resident APIs
export const fetchHostelResidents = () => axios.get(`${API_BASE}/hostel-residents`);
export const createHostelResident = (data) => axios.post(`${API_BASE}/hostel-residents`, data);
export const updateHostelResident = (id, data) => axios.put(`${API_BASE}/hostel-residents/${id}`, data);
export const deleteHostelResident = (id) => axios.delete(`${API_BASE}/hostel-residents/${id}`);
export const getHostelResidentById = (id) => axios.get(`${API_BASE}/hostel-residents/${id}`);
export const getResidentsByHostel = (hostelId) => axios.get(`${API_BASE}/hostel-residents/hostel/${hostelId}`);
export const getResidentsByStudent = (studentId) => axios.get(`${API_BASE}/hostel-residents/student/${studentId}`);
export const getHostelStatistics = () => axios.get(`${API_BASE}/hostel-residents/stats`);

// Student APIs for hostel management
export const fetchStudents = () => axios.get(`${API_BASE}/students`);