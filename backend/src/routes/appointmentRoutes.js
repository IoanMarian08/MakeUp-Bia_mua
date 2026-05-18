import { Router } from 'express';
import { appointmentController } from '../controllers/appointmentController.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(appointmentController.list));
router.post('/', asyncHandler(appointmentController.create));
router.patch('/:id/status', asyncHandler(appointmentController.updateStatus));
router.delete('/:id', asyncHandler(appointmentController.remove));

export default router;
