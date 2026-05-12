import api from './api';

export const userService = {
  getAll: async () => {
    const response = await api.get('/users');
    return response.data;
  },
  updateRole: async (id: string, role: string) => {
    const response = await api.put(`/users/${id}/role`, { role });
    return response.data;
  },
  getAnalytics: async () => {
    const response = await api.get('/users/analytics');
    return response.data;
  },
};
