import axios from 'axios';

const BASE_URL = 'http://localhost:1000/api/requirements';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

const apiApplications = axios.create({
  baseURL: 'http://localhost:1000/api/applications',
  headers: { 'Content-Type': 'multipart/form-data' },
});

apiApplications.interceptors.response.use(
  response => response,
  error => {
    console.error("API Error Response:", error.response);
    console.error("API Error Message:", error.message);
    return Promise.reject(error);
  }
);

export const getAllRequirements = () => api.get('/all');
export const getRequirementById = (id) => api.get(`/${id}`);
export const createRequirement = (data) => api.post('', data);
export const updateRequirement = (id, data) => api.put(`/${id}`, data);
export const deleteRequirement = (id) => api.delete(`/${id}`);
export const getByStatus = (status) => api.get(`/status/${status}`);
export const getByDepartment = (department) => api.get(`/department/${department}`);
export const getMatchedCandidates = (requirementId) => api.get(`/match/${requirementId}`);
export const applyToRequirement = async (formData) => {
  console.log("Calling applyToRequirement API...");
  const response = await apiApplications.post('', formData);
  console.log("API Response:", response);
  return response;
};

export const downloadResume = async (applicationId) => {
  const response = await apiApplications.get(`/${applicationId}/resume`, {
    responseType: 'blob',
  });
  return response;
};

export default api;