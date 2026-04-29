import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { Ticket } from '../entity/Ticket';
import { Reservation, ReservationStatus } from '../entity/Reservation';

export const reserveTicket = async (req: Request, res: Response) => {
  const { userId, concertId } = req.body;

  const queryRunner = AppDataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    // 1. find ONE available ticket
    const ticket = await queryRunner.manager
      .createQueryBuilder(Ticket, 't')
      .where('t.concertId = :concertId', { concertId })
      .andWhere('t.isAvailable = :isAvailable', { isAvailable: true })
      .getOne();

    if (!ticket) {
      await queryRunner.rollbackTransaction();
      return res.status(400).json({ message: 'No tickets available' });
    }

    // 2. mark ticket as unavailable
    ticket.isAvailable = false;
    await queryRunner.manager.save(ticket);

    // 3. create reservation
    const reservation = queryRunner.manager.create(Reservation, {
      userId,
      ticketId: ticket.id,
      status: ReservationStatus.PENDING,
    });

    await queryRunner.manager.save(reservation);

    // 4. commit
    await queryRunner.commitTransaction();

    return res.json({
      message: 'Ticket reserved',
      reservationId: reservation.id,
    });
  } catch (error) {
    // rollback EVERYTHING if anything fails
    await queryRunner.rollbackTransaction();

    console.error(error);
    return res.status(500).json({ message: 'Reservation failed' });
  } finally {
    await queryRunner.release();
  }
};
