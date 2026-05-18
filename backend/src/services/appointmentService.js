import { ApiError } from '../utils/ApiError.js';
import { createCollectionService } from './collectionService.js';
import { mockAppointments } from './mockData.js';

const appointments = createCollectionService('appointments', mockAppointments);

export const appointmentService = {
  list: () => appointments.list(),

  async create(payload) {
    const existing = await appointments.list();
    const duplicate = existing.some(
      (item) => item.date === payload.date && item.time === payload.time && item.status !== 'cancelled',
    );

    if (duplicate) {
      throw new ApiError(409, 'This time slot is already booked.');
    }

    return appointments.create({ ...payload, status: 'pending' });
  },

  updateStatus: (id, status) => appointments.update(id, { status }),
  remove: (id) => appointments.remove(id),
};
