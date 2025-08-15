import { MigrationInterface, QueryRunner } from "typeorm";

export class AddLessonAttempt1755251824770 implements MigrationInterface {
    name = 'AddLessonAttempt1755251824770'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "lesson_attempts" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT ('now'::text)::timestamp(6) with time zone, "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT ('now'::text)::timestamp(6) with time zone, "lessonId" uuid NOT NULL, "userId" uuid NOT NULL, "correctCount" integer NOT NULL DEFAULT '0', "isCompleted" boolean NOT NULL DEFAULT false, "earnedXp" integer NOT NULL DEFAULT '0', "startedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT ('now'::text)::timestamp(6) with time zone, "completedAt" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_f77f6a55976c55b6639d7136578" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "lesson_attempts" ADD CONSTRAINT "FK_dcbf1744b7e32f50a511dd115fa" FOREIGN KEY ("lessonId") REFERENCES "lessons"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "lesson_attempts" ADD CONSTRAINT "FK_af5871c5a886103d30ed5567dd6" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "lesson_attempts" DROP CONSTRAINT "FK_af5871c5a886103d30ed5567dd6"`);
        await queryRunner.query(`ALTER TABLE "lesson_attempts" DROP CONSTRAINT "FK_dcbf1744b7e32f50a511dd115fa"`);
        await queryRunner.query(`DROP TABLE "lesson_attempts"`);
    }

}
