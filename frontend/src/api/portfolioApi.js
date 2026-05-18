import { apiClient } from './client';

export const backendPortfolioApi = {
  list: () => apiClient.get('/portfolio'),
  create: (payload) => apiClient.post('/portfolio', payload),
  update: (id, payload) => apiClient.patch(`/portfolio/${id}`, payload),
  remove: (id) => apiClient.delete(`/portfolio/${id}`),
};
