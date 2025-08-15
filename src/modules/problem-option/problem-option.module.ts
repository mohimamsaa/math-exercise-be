import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { ProblemOptionService } from './problem-option.service';
import { DataSource } from 'typeorm';
import { ProblemOption } from './problem-option.entity';

@Module({
  imports: [DatabaseModule],
  providers: [
    {
      provide: 'PROBLEM_OPTION_REPOSITORY',
      useFactory: (dataSource: DataSource) =>
        dataSource.getRepository(ProblemOption),
      inject: ['DATA_SOURCE'],
    },
    ProblemOptionService,
  ],
  exports: [ProblemOptionService],
})
export class ProblemOptionModule {}
