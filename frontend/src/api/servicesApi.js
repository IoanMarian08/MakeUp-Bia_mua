import { apiClient } from './client';

export const backendServicesApi = {
  list: () => apiClient.get('/services'),
  create: (payload) => apiClient.post('/services', payload),
  update: (id, payload) => apiClient.patch(`/services/${id}`, payload),
  remove: (id) => apiClient.delete(`/services/${id}`),
};
