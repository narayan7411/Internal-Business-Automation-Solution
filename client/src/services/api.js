import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const getMaintenanceRecords = async () => {
  const response = await axios.get(`${API_BASE_URL}/maintenance`);
  return response.data;
};

export const getMaintenanceRecord = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/maintenance/${id}`);
  return response.data;
};

export const createMaintenanceRecord = async (data) => {
  const response = await axios.post(`${API_BASE_URL}/maintenance`, data);
  return response.data;
};

export const updateMaintenanceRecord = async (id, data) => {
  const response = await axios.put(`${API_BASE_URL}/maintenance/${id}`, data);
  return response.data;
};

export const deleteMaintenanceRecord = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/maintenance/${id}`);
  return response.data;
};

export const getStats = async () => {
  const response = await axios.get(`${API_BASE_URL}/stats`);
  return response.data;
};
