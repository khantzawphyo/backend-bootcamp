import express from 'express';
import { AppDataSource } from './config/data-source';
import { Concert } from './entity/Concert';
import { Ticket } from './entity/Ticket';

import routes from './routes';

import { cleanupExpiredReservations } from './services/cleanup.service';

setInterval(() => {
  cleanupExpiredReservations();
}, 60000); // every 1 min

const app = express();
app.use(express.json());
app.use('/api/v1', routes);

AppDataSource.initialize().then(async () => {
  console.log('Database connected');

  const concertRepo = AppDataSource.getRepository(Concert);
  const ticketRepo = AppDataSource.getRepository(Ticket);

  const existing = await concertRepo.find();
  if (existing.length === 0) {
    const concert = concertRepo.create({
      name: 'Coldplay Live',
      totalTickets: 5,
    });

    await concertRepo.save(concert);

    for (let i = 0; i < 5; i++) {
      const ticket = ticketRepo.create({
        concertId: concert.id,
        isAvailable: true,
      });
      await ticketRepo.save(ticket);
    }

    console.log('Seeded initial data');
  }

  app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
  });
});
