import axiosInstance from './axiosInstance';

export async function getEmployees(params, signal) {
  const response = await axiosInstance.get('/employees', { params, signal });
  return response.data;
}

export async function getEmployeeById(id, signal) {
  const response = await axiosInstance.get(`/employees/${id}`, { signal });
  return response.data;
}

export async function createEmployee(data) {
  const response = await axiosInstance.post('/employees', data);
  return response.data;
}

export async function updateEmployee(id, data) {
  const response = await axiosInstance.put(`/employees/${id}`, data);
  return response.data;
}

export async function patchEmployee(id, data) {
  const response = await axiosInstance.patch(`/employees/${id}`, data);
  return response.data;
}

export async function deleteEmployee(id) {
  const response = await axiosInstance.delete(`/employees/${id}`);
  return response.data;
}
