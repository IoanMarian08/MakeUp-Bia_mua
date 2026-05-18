import { partialServiceSchema, serviceSchema } from '../schemas/serviceSchema.js';
import { serviceService } from '../services/serviceService.js';
import { ApiError } from '../utils/ApiError.js';

export const serviceController = {
  async list(_req, res) {
    res.json(await serviceService.list());
  },

  async create(req, res) {
    const payload = serviceSchema.parse(req.body);
    res.status(201).json(await serviceService.create(payload));
  },

  async update(req, res) {
    const payload = partialServiceSchema.parse(req.body);
    const service = await serviceService.update(req.params.id, payload);
    if (!service) throw new ApiError(404, 'Service not found.');
    res.json(service);
  },

  async remove(req, res) {
    await serviceService.remove(req.params.id);
    res.status(204).send();
  },
};
