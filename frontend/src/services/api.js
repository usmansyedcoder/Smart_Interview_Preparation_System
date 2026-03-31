import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interview APIs
export const startInterview = async (userId, domain) => {
  const response = await api.post('/interview/start', { user_id: userId, domain });
  return response.data;
};

export const submitResponse = async (sessionId, response) => {
  const responseData = await api.post('/interview/respond', { session_id: sessionId, response });
  return responseData.data;
};

export const endInterview = async (sessionId) => {
  const response = await api.post('/interview/end', { session_id: sessionId });
  return response.data;
};

export const getInterviewHistory = async (sessionId) => {
  const response = await api.get(`/interview/history/${sessionId}`);
  return response.data;
};

// Resume APIs
export const analyzeResume = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/resume/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const getATSTips = async (jobDescription) => {
  const response = await api.post('/resume/ats-tips', null, {
    params: { job_description: jobDescription }
  });
  return response.data;
};

export default api;