import axios from 'axios';

const API_BASE_URL = process.env.BACKEND_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const generateScenarios = async (requirement) => {
  try {
    const response = await api.post('/generate', { text: requirement });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 
      'Failed to generate scenarios. Please try again.'
    );
  }
};

export const approveScenario = async (scenario) => {
  try {
    const response = await api.post('/approve', { scenario });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 
      'Failed to approve scenario. Please try again.'
    );
  }
};
