import axios from "axios";

const API_BASE = "http://localhost:5000/api";

// Fee Management
export const createFeeStructure = (data) => axios.post(`${API_BASE}/accounts/fees/structures`, data);
export const getAllFeeRecords = () => axios.get(`${API_BASE}/accounts/fees`);
export const getFeeDetails = (params) => axios.get(`${API_BASE}/accounts/fees/details`, { params });
export const updateFeeStructure = (feeId, data) => axios.patch(`${API_BASE}/accounts/fees/${feeId}`, data);
export const deleteFee = (id) => axios.delete(`${API_BASE}/accounts/fees/${id}`);

export const fetchSalaries = () => axios.get(`${API_BASE}/accounts/salaries`);
export const addSalary = (data) => axios.post(`${API_BASE}/accounts/salaries`, data);
export const deleteSalary = (id) => axios.delete(`${API_BASE}/accounts/salaries/${id}`);

export const fetchBudgets = () => axios.get(`${API_BASE}/accounts/budgets`);
export const addBudget = (data) => axios.post(`${API_BASE}/accounts/budgets`, data);
export const deleteBudget = (id) => axios.delete(`${API_BASE}/accounts/budgets/${id}`);

export const fetchVendors = () => axios.get(`${API_BASE}/accounts/vendors`);
export const addVendorPayment = (data) => axios.post(`${API_BASE}/accounts/vendors`, data);
export const deleteVendorPayment = (id) => axios.delete(`${API_BASE}/accounts/vendors/${id}`);

export const fetchLedgers = () => axios.get(`${API_BASE}/accounts/ledgers`);
export const addLedger = (data) => axios.post(`${API_BASE}/accounts/ledgers`, data);
export const deleteLedger = (id) => axios.delete(`${API_BASE}/accounts/ledgers/${id}`);

export const getTotalBudget = (year) => axios.get(`${API_BASE}/accounts/budgets/total-budget/${year}`);
export const setTotalBudget = (data) => axios.post(`${API_BASE}/accounts/budgets/total-budget`, data);