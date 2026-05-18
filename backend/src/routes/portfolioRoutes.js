import { Router } from 'express';
import { portfolioController } from '../controllers/portfolioController.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(portfolioController.list));
router.post('/', asyncHandler(portfolioController.create));
router.patch('/:id', asyncHandler(portfolioController.update));
router.delete('/:id', asyncHandler(portfolioController.remove));

export default router;
