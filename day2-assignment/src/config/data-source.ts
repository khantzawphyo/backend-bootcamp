import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Concert } from "../entity/Concert";
import { Ticket } from "../entity/Ticket";
import { Reservation } from "../entity/Reservation";

entities: [Concert, Ticket, Reservation]

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: 'database.sqlite',
  synchronize: false,
  logging: true,
  entities: ['src/entity/*.ts'],
  migrations: ['src/migration/*.ts'],
});
