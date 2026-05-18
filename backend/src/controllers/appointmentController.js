import { appointmentSchema, appointmentStatusSchema } from '../schemas/appointmentSchema.js';
import { appointmentService } from '../services/appointmentService.js';
import { ApiError } from '../utils/ApiError.js';

export const appointmentController = {
  async list(_req, res) {
    res.json(await appointmentService.list());
  },

  async create(req, res) {
    const payload = appointmentSchema.parse(req.body);
    const appointment = await appointmentService.create(payload);
    res.status(201).json(appointment);
  },

  async updateStatus(req, res) {
    const { status } = appointmentStatusSchema.parse(req.body);
    const appointment = await appointmentService.updateStatus(req.params.id, status);
    if (!appointment) throw new ApiError(404, 'Appointment not found.');
    res.json(appointment);
  },

  async remove(req, res) {
    await appointmentService.remove(req.params.id);
    res.status(204).send();
  },
};
