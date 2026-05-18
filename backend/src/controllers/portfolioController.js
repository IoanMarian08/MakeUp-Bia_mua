import { partialPortfolioSchema, portfolioSchema } from '../schemas/portfolioSchema.js';
import { portfolioService } from '../services/portfolioService.js';
import { ApiError } from '../utils/ApiError.js';

export const portfolioController = {
  async list(_req, res) {
    res.json(await portfolioService.list());
  },

  async create(req, res) {
    const payload = portfolioSchema.parse(req.body);
    res.status(201).json(await portfolioService.create(payload));
  },

  async update(req, res) {
    const payload = partialPortfolioSchema.parse(req.body);
    const portfolioItem = await portfolioService.update(req.params.id, payload);
    if (!portfolioItem) throw new ApiError(404, 'Portfolio item not found.');
    res.json(portfolioItem);
  },

  async remove(req, res) {
    await portfolioService.remove(req.params.id);
    res.status(204).send();
  },
};
