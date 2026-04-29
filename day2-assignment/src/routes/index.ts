import { Router } from 'express';
import concertRoutes from './concert.routes';
import reservationRoutes from './reservation.routes';
import purchaseRoutes from './purchase.routes';

const router = Router();

router.use(concertRoutes);
router.use(reservationRoutes);
router.use(purchaseRoutes);

export default router;
