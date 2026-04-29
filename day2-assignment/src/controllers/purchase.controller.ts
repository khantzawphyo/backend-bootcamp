import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { Reservation, ReservationStatus } from '../entity/Reservation';

export const purchaseTicket = async (req: Request, res: Response) => {
  const { reservationId } = req.body;

  const queryRunner = AppDataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const reservation = await queryRunner.manager.findOne(Reservation, {
      where: { id: reservationId },
    });

    if (!reservation) {
      await queryRunner.rollbackTransaction();
      return res.status(404).json({ message: 'Reservation not found' });
    }

    // check status
    if (reservation.status !== ReservationStatus.PENDING) {
      await queryRunner.rollbackTransaction();
      return res.status(400).json({ message: 'Already processed' });
    }

    // check expiry (5 minutes)
    const now = new Date();
    const createdAt = new Date(reservation.createdAt);
    const diff = (now.getTime() - createdAt.getTime()) / 1000;

    if (diff > 300) {
      await queryRunner.rollbackTransaction();
      return res.status(400).json({ message: 'Reservation expired' });
    }

    // update status
    reservation.status = ReservationStatus.COMPLETED;
    await queryRunner.manager.save(reservation);

    await queryRunner.commitTransaction();

    return res.json({ message: 'Purchase successful' });
  } catch (error) {
    await queryRunner.rollbackTransaction();
    console.error(error);
    return res.status(500).json({ message: 'Purchase failed' });
  } finally {
    await queryRunner.release();
  }
};
