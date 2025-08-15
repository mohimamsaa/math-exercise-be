import { Module } from '@nestjs/common';
import { LessonController } from './lesson.controller';
import { LessonService } from './lesson.service';
import { DatabaseModule } from 'src/modules/database/database.module';
import { DataSource } from 'typeorm';
import { Lesson } from './lesson.entity';
import { LessonAttemptModule } from '../lesson-attempt/lesson-attempt.module';
import { SubmissionModule } from '../submission/submission.module';
import { UserProgressModule } from '../user-progress/user-progress.module';

@Module({
  imports: [
    DatabaseModule,
    LessonAttemptModule,
    SubmissionModule,
    UserProgressModule,
  ],
  controllers: [LessonController],
  providers: [
    {
      provide: 'LESSON_REPOSITORY',
      useFactory: (dataSource: DataSource) => dataSource.getRepository(Lesson),
      inject: ['DATA_SOURCE'],
    },
    LessonService,
  ],
})
export class LessonModule {}
