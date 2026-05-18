import { contactSchema } from '../schemas/contactSchema.js';
import { contactService } from '../services/contactService.js';

export const contactController = {
  async create(req, res) {
    const payload = contactSchema.parse(req.body);
    const message = await contactService.create(payload);
    res.status(201).json({ message: 'Contact message received.', item: message });
  },
};
