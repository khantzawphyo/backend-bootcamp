import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Ticket } from './Ticket';

@Entity()
export class Concert {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  totalTickets!: number;

  @OneToMany(() => Ticket, (ticket) => ticket.concert)
  tickets!: Ticket[];
}
