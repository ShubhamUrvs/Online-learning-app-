import api from './api';

export const progressService = {
  update: async (data: { courseId: string; lessonId: string; isCompleted: boolean }) => {
    const response = await api.post('/progress/update', data);
    return response.data;
  },
  getByCourse: async (courseId: string) => {
    const response = await api.get(`/progress/${courseId}`);
    return response.data;
  },
};
