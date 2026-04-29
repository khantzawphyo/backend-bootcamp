import { MigrationInterface, QueryRunner } from "typeorm";

export class AddIndexes1777490090328 implements MigrationInterface {
    name = 'AddIndexes1777490090328'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE INDEX "idx_ticket_concertId" ON "ticket" ("concertId") `);
        await queryRunner.query(`CREATE INDEX "idx_pending_reservations" ON "reservation" ("status") WHERE status = 'PENDING'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "idx_pending_reservations"`);
        await queryRunner.query(`DROP INDEX "idx_ticket_concertId"`);
    }

}
