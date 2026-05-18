import { Router } from 'express';
import { serviceController } from '../controllers/serviceController.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(serviceController.list));
router.post('/', asyncHandler(serviceController.create));
router.patch('/:id', asyncHandler(serviceController.update));
router.delete('/:id', asyncHandler(serviceController.remove));

export default router;
