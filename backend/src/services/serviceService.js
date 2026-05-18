import { createCollectionService } from './collectionService.js';
import { mockServices } from './mockData.js';

export const serviceService = createCollectionService('services', mockServices);
