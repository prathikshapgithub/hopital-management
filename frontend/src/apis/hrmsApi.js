import axios from "axios";

const API_BASE = "http://localhost:5173/api";

export const fetchEmployees = () => axios.get(`${API_BASE}/hrms/employees`);
export const addEmployee = (data) => axios.post(`${API_BASE}/hrms/employees`, data);
export const deleteEmployee = (id) => axios.delete(`${API_BASE}/hrms/employees/${id}`);

export const fetchEmployeeAttendance = () => axios.get(`${API_BASE}/hrms/attendance`);
export const markEmployeeAttendance = (data) => axios.post(`${API_BASE}/hrms/attendance`, data);
export const deleteEmployeeAttendance = (id) => axios.delete(`${API_BASE}/hrms/attendance/${id}`);

export const fetchLeaveRequests = () => axios.get(`${API_BASE}/hrms/leaves`);
export const applyLeave = (data) => axios.post(`${API_BASE}/hrms/leaves`, data);
export const approveLeave = (id) => axios.put(`${API_BASE}/hrms/leaves/${id}/approve`);
export const rejectLeave = (id) => axios.put(`${API_BASE}/hrms/leaves/${id}/reject`);
export const deleteLeave = (id) => axios.delete(`${API_BASE}/hrms/leaves/${id}`);

export const fetchPayrolls = () => axios.get(`${API_BASE}/hrms/payrolls`);
export const generatePayroll = (data) => axios.post(`${API_BASE}/hrms/payrolls`, data);
export const deletePayroll = (id) => axios.delete(`${API_BASE}/hrms/payrolls/${id}`);

export const fetchDepartments = () => axios.get(`${API_BASE}/hrms/departments`);
export const addDepartment = (data) => axios.post(`${API_BASE}/hrms/departments`, data);
export const deleteDepartment = (id) => axios.delete(`${API_BASE}/hrms/departments/${id}`);

export const fetchRoles = () => axios.get(`${API_BASE}/hrms/roles`);
export const addRole = (data) => axios.post(`${API_BASE}/hrms/roles`, data);
export const deleteRole = (id) => axios.delete(`${API_BASE}/hrms/roles/${id}`);

export const mapEmployeeRoleDept = (data) => axios.post(`${API_BASE}/hrms/role-mapping`, data);
export const fetchRoleMappings = () => axios.get(`${API_BASE}/hrms/role-mapping`);
export const deleteRoleMapping = (id) => axios.delete(`${API_BASE}/hrms/role-mapping/${id}`);

export const fetchContracts = () => axios.get(`${API_BASE}/hrms/contracts`);
export const addContract = (data) => axios.post(`${API_BASE}/hrms/contracts`, data, {
  headers: { "Content-Type": "multipart/form-data" }
});
export const deleteContract = (id) => axios.delete(`${API_BASE}/hrms/contracts/${id}`);