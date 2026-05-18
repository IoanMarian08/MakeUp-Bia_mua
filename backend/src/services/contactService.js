import { createCollectionService } from './collectionService.js';
import { mockMessages } from './mockData.js';

const messages = createCollectionService('contactMessages', mockMessages);

export const contactService = {
  async create(payload) {
    return messages.create(payload);
  },
};
