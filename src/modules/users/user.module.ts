import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { DatabaseModule } from 'src/modules/database/database.module';
import { DataSource } from 'typeorm';
import { User } from './user.entity';
import { UserProgressModule } from '../user-progress/user-progress.module';
import { UserController } from './user.controller';

@Module({
  controllers: [UserController],
  imports: [DatabaseModule, UserProgressModule],
  exports: [UserService],
  providers: [
    {
      provide: 'USER_REPOSITORY',
      useFactory: (dataSource: DataSource) => dataSource.getRepository(User),
      inject: ['DATA_SOURCE'],
    },
    UserService,
  ],
})
export class UserModule {}
