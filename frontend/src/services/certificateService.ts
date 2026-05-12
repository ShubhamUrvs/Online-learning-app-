import api from './api';

export const certificateService = {
  generate: async (courseId: string) => {
    const response = await api.post('/certificates/generate', { courseId });
    return response.data;
  },
  getAll: async () => {
    const response = await api.get('/certificates');
    return response.data;
  },
};
