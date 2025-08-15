import { Module } from '@nestjs/common';
import { UserProgress } from './user-progress.entity';
import { UserProgressService } from './user-progress.service';
import { DataSource } from 'typeorm';
import { DatabaseModule } from 'src/modules/database/database.module';

@Module({
  imports: [DatabaseModule],
  exports: [UserProgressService],
  providers: [
    {
      provide: 'USER_PROGRESS_REPOSITORY',
      useFactory: (dataSource: DataSource) =>
        dataSource.getRepository(UserProgress),
      inject: ['DATA_SOURCE'],
    },
    UserProgressService,
  ],
})
export class UserProgressModule {}
