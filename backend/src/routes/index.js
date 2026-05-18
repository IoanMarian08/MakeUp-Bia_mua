import { Router } from 'express';
import healthRoutes from './healthRoutes.js';
import appointmentRoutes from './appointmentRoutes.js';
import serviceRoutes from './serviceRoutes.js';
import portfolioRoutes from './portfolioRoutes.js';
import contactRoutes from './contactRoutes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/services', serviceRoutes);
router.use('/portfolio', portfolioRoutes);
router.use('/contact', contactRoutes);

export default router;
