import {
  Index,
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Ticket } from './Ticket';

export enum ReservationStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
}

@Index('idx_pending_reservations', ['status'], {
  where: "status = 'PENDING'",
})
@Entity()
export class Reservation {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  userId!: string;

  @ManyToOne(() => Ticket)
  ticket!: Ticket;

  @Column()
  ticketId!: number;

  @Column({
    type: 'text',
  })
  status!: ReservationStatus;

  @CreateDateColumn()
  createdAt!: Date;
}
