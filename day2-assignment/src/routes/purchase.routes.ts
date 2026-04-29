import { Router } from 'express';
import { purchaseTicket } from '../controllers/purchase.controller';

const router = Router();

router.post('/purchase', purchaseTicket);

export default router;
