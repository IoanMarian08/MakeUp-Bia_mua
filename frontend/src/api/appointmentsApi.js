import { apiClient } from './client';

export const appointmentsApi = {
  list: () => apiClient.get('/appointments'),
  create: (payload) => apiClient.post('/appointments', payload),
  updateStatus: (id, status) => apiClient.patch(`/appointments/${id}/status`, { status }),
  remove: (id) => apiClient.delete(`/appointments/${id}`),
};
