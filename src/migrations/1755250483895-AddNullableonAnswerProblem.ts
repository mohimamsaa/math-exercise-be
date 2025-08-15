import { MigrationInterface, QueryRunner } from "typeorm";

export class AddNullableonAnswerProblem1755250483895 implements MigrationInterface {
    name = 'AddNullableonAnswerProblem1755250483895'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "problems" ALTER COLUMN "answer" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "problems" ALTER COLUMN "answer" SET NOT NULL`);
    }

}
