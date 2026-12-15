import axiosInstance from './axiosInstance';

export async function getEmployees(params, signal) {
  const response = await axiosInstance.get('/users', { params, signal });
  return response.data;
}

export async function getEmployeeById(id, signal) {
  const response = await axiosInstance.get(`/users/${id}`, { signal });
  return response.data;
}

export async function createEmployee(data) {
  const response = await axiosInstance.post('/users', data);
  return response.data;
}

export async function updateEmployee(id, data) {
  const response = await axiosInstance.put(`/users/${id}`, data);
  return response.data;
}

export async function patchEmployee(id, data) {
  const response = await axiosInstance.patch(`/users/${id}`, data);
  return response.data;
}

export async function deleteEmployee(id) {
  const response = await axiosInstance.delete(`/users/${id}`);
  return response.data;
}
