import { Module } from '@nestjs/common';
import { LessonModule } from './modules/lesson/lesson.module';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './modules/users/user.module';
import { LessonAttemptModule } from './modules/lesson-attempt/lesson-attempt.module';
import { SubmissionModule } from './modules/submission/submission.module';
import { ProblemModule } from './modules/problem/problem.module';
import { ProblemOptionModule } from './modules/problem-option/problem-option.module';
import { UserProgressModule } from './modules/user-progress/user-progress.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    LessonModule,
    UserModule,
    LessonAttemptModule,
    SubmissionModule,
    ProblemModule,
    ProblemOptionModule,
    UserProgressModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
