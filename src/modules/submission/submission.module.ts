import { Module } from '@nestjs/common';
import { SubmissionService } from './submission.service';
import { DatabaseModule } from '../database/database.module';
import { DataSource } from 'typeorm';
import { Submission } from './submission.entity';
import { ProblemModule } from '../problem/problem.module';
import { ProblemOptionModule } from '../problem-option/problem-option.module';
import { SubmissionController } from './submission.controller';

@Module({
  controllers: [SubmissionController],
  imports: [DatabaseModule, ProblemModule, ProblemOptionModule],
  providers: [
    {
      provide: 'SUBMISSION_REPOSITORY',
      useFactory: (dataSource: DataSource) =>
        dataSource.getRepository(Submission),
      inject: ['DATA_SOURCE'],
    },
    SubmissionService,
  ],
  exports: [SubmissionService],
})
export class SubmissionModule {}
