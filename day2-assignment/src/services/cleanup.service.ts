import { AppDataSource } from '../config/data-source';
import { Reservation, ReservationStatus } from '../entity/Reservation';
import { Ticket } from '../entity/Ticket';

export const cleanupExpiredReservations = async () => {
  const queryRunner = AppDataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const expired = await queryRunner.manager
      .createQueryBuilder(Reservation, 'r')
      .where('r.status = :status', { status: ReservationStatus.PENDING })
      .andWhere("r.createdAt < datetime('now', '-5 minutes')")
      .getMany();

    for (const reservation of expired) {
      // release ticket
      await queryRunner.manager.update(
        Ticket,
        { id: reservation.ticketId },
        { isAvailable: true },
      );

      // remove reservation (or mark expired)
      await queryRunner.manager.delete(Reservation, reservation.id);
    }

    await queryRunner.commitTransaction();

    console.log(`Cleaned ${expired.length} expired reservations`);
  } catch (error) {
    await queryRunner.rollbackTransaction();
    console.error('Cleanup failed:', error);
  } finally {
    await queryRunner.release();
  }
};
