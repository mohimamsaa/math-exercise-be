import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from 'src/shared/model/base.entity';
import { User } from '../users/user.entity';

@Entity()
export class UserProgress extends BaseEntity {
  @ManyToOne(() => User, (user) => user.id)
  user: User;

  @Column()
  totalExp: number;

  @Column()
  currentStreak: number;

  @Column()
  longestStreak: number;

  @Column({
    type: 'timestamptz',
    nullable: true,
  })
  lastSubmissionAt: Date;
}
