import api from './api';

export const courseService = {
  getAll: async (params?: any) => {
    const response = await api.get('/courses', { params });
    return response.data;
  },
  getById: async (id: string) => {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  },
  create: async (courseData: any) => {
    const response = await api.post('/courses', courseData);
    return response.data;
  },
};
