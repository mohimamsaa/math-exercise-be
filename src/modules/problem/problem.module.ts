import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { ProblemService } from './problem.service';
import { DataSource } from 'typeorm';
import { Problem } from './problem.entity';

@Module({
  imports: [DatabaseModule],
  providers: [
    {
      provide: 'PROBLEM_REPOSITORY',
      useFactory: (dataSource: DataSource) => dataSource.getRepository(Problem),
      inject: ['DATA_SOURCE'],
    },
    ProblemService,
  ],
  exports: [ProblemService],
})
export class ProblemModule {}
