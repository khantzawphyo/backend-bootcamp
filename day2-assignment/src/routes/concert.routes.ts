import { Router } from 'express';
import { getConcerts } from '../controllers/concert.controller';

const router = Router();

router.get('/concerts', getConcerts);

export default router;
