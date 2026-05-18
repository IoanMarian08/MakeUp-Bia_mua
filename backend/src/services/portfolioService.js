import { createCollectionService } from './collectionService.js';
import { mockPortfolio } from './mockData.js';

export const portfolioService = createCollectionService('portfolio', mockPortfolio);
