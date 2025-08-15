import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { BaseEntity } from 'src/shared/model/base.entity';
import { UserProgress } from '../user-progress/user-progress.entity';

@Entity({ name: 'users' })
export class User extends BaseEntity {
  @Column()
  userName: string;

  @OneToOne(() => UserProgress, (userProgress) => userProgress.user)
  userProgress: UserProgress;
}
