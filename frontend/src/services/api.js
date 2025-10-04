import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const response = await axios.post(`${API_BASE_URL}/accounts/token/refresh/`, {
          refresh: refreshToken,
        });

        const { access } = response.data;
        localStorage.setItem('access_token', access);

        originalRequest.headers.Authorization = `Bearer ${access}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/accounts/register/', data),
  login: (data) => api.post('/accounts/login/', data),
  logout: (refreshToken) => api.post('/accounts/logout/', { refresh_token: refreshToken }),
  getProfile: () => api.get('/accounts/profile/'),
  updateProfile: (data) => api.patch('/accounts/profile/', data),
  changePassword: (data) => api.post('/accounts/password/change/', data),
  getCompanies: () => api.get('/accounts/companies/'),
  getStudents: () => api.get('/accounts/students/'),
};

// Jobs API
export const jobsAPI = {
  getJobs: (params) => api.get('/jobs/', { params }),
  getJob: (id) => api.get(`/jobs/${id}/`),
  createJob: (data) => api.post('/jobs/', data),
  updateJob: (id, data) => api.patch(`/jobs/${id}/`, data),
  deleteJob: (id) => api.delete(`/jobs/${id}/`),
  getMyJobs: () => api.get('/jobs/my-jobs/'),
  getPendingJobs: () => api.get('/jobs/pending/'),
  approveJob: (id, action, reason) => api.post(`/jobs/${id}/approve/`, { action, rejection_reason: reason }),
  getJobStats: () => api.get('/jobs/stats/'),
};

// Applications API
export const applicationsAPI = {
  apply: (data) => api.post('/applications/apply/', data),
  getMyApplications: () => api.get('/applications/my-applications/'),
  getCompanyApplications: (params) => api.get('/applications/company-applications/', { params }),
  getApplication: (id) => api.get(`/applications/${id}/`),
  updateApplicationStatus: (id, data) => api.patch(`/applications/${id}/update-status/`, data),
  withdrawApplication: (id) => api.post(`/applications/${id}/withdraw/`),
  addNote: (data) => api.post('/applications/notes/create/', data),
  getNotes: (applicationId) => api.get(`/applications/${applicationId}/notes/`),
  sendMessage: (data) => api.post('/applications/messages/send/', data),
  getMessages: () => api.get('/applications/messages/'),
  getMessage: (id) => api.get(`/applications/messages/${id}/`),
};

// Certificates API
export const certificatesAPI = {
  getMyCertificates: () => api.get('/certificates/my-certificates/'),
  getCertificate: (id) => api.get(`/certificates/${id}/`),
  getTestimonials: () => api.get('/certificates/testimonials/'),
  createTestimonial: (data) => api.post('/certificates/testimonials/create/', data),
  getMyTestimonials: () => api.get('/certificates/testimonials/my-testimonials/'),
  getPendingTestimonials: () => api.get('/certificates/testimonials/pending/'),
};

export default api;
