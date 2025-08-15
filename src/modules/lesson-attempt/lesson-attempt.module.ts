import { Module } from '@nestjs/common';
import { LessonAttemptController } from './lesson-attempt.controller';
import { LessonAttemptService } from './lesson-attempt.service';
import { DatabaseModule } from 'src/modules/database/database.module';
import { DataSource } from 'typeorm';
import { LessonAttempt } from './lesson-attempt.entity';

@Module({
  imports: [DatabaseModule],
  controllers: [LessonAttemptController],
  providers: [
    {
      provide: 'LESSON_ATTEMPT_REPOSITORY',
      useFactory: (dataSource: DataSource) => dataSource.getRepository(LessonAttempt),
      inject: ['DATA_SOURCE'],
    },
    LessonAttemptService,
  ],
  exports: [LessonAttemptService],
})
export class LessonAttemptModule {}