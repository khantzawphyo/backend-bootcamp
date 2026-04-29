import { Router } from 'express';
import { reserveTicket } from '../controllers/reservation.controller';

const router = Router();

router.post('/reserve', reserveTicket);

export default router;
