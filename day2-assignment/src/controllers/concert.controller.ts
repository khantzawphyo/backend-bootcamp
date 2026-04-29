import { AppDataSource } from '../config/data-source';
import { Concert } from '../entity/Concert';
import { Ticket } from '../entity/Ticket';
import { Reservation, ReservationStatus } from '../entity/Reservation';
import { Request, Response } from 'express';

export const getConcerts = async (req: Request, res: Response) => {
  try {
    const concertRepo = AppDataSource.getRepository(Concert);
    const ticketRepo = AppDataSource.getRepository(Ticket);
    const reservationRepo = AppDataSource.getRepository(Reservation);

    const concerts = await concertRepo.find();

    const result = [];

    for (const concert of concerts) {
      // total tickets
      const total = await ticketRepo.count({
        where: { concertId: concert.id },
      });

      // reserved (pending + completed)
      const reserved = await reservationRepo
        .createQueryBuilder('r')
        .innerJoin('r.ticket', 't')
        .where('t.concertId = :concertId', { concertId: concert.id })
        .andWhere('r.status IN (:...statuses)', {
          statuses: [ReservationStatus.PENDING, ReservationStatus.COMPLETED],
        })
        .getCount();

      result.push({
        id: concert.id,
        name: concert.name,
        totalTickets: total,
        availableTickets: total - reserved,
      });
    }

    return res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
