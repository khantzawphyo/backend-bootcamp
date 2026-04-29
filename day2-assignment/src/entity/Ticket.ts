import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Index } from 'typeorm';
import { Concert } from './Concert';

@Index('idx_ticket_concertId', ['concertId'])
@Entity()
export class Ticket {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Concert, (concert) => concert.tickets)
  concert!: Concert;

  @Column()
  concertId!: number;

  @Column({ default: true })
  isAvailable!: boolean;

  @Column({ default: 'General' })
  category!: string;
}
