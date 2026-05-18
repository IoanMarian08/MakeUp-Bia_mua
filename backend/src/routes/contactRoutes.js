import { Router } from 'express';
import { contactController } from '../controllers/contactController.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.post('/', asyncHandler(contactController.create));

export default router;
