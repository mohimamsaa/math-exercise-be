import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from 'src/shared/model/base.entity';
import { Lesson } from '../lesson/lesson.entity';
import { User } from '../users/user.entity';
import { Submission } from '../submission/submission.entity';

@Entity({ name: 'lesson_attempts' })
export class LessonAttempt extends BaseEntity {
  @ManyToOne(() => Lesson, (lesson) => lesson.id, {
    eager: false,
  })
  lesson: Lesson;

  @Column()
  lessonId: string;

  @ManyToOne(() => User, (user) => user.id, {
    eager: false,
  })
  user: User;

  @Column()
  userId: string;

  @Column({
    type: 'int',
    default: 0,
    nullable: false,
  })
  correctCount: number;

  @Column({
    type: 'boolean',
    default: false,
    nullable: false,
  })
  isCompleted: boolean;

  @Column({
    type: 'int',
    default: 0,
    nullable: false,
  })
  earnedXp: number;

  @Column({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP(6)',
    nullable: false,
  })
  startedAt: Date;

  @Column({
    type: 'timestamptz',
    nullable: true,
  })
  completedAt: Date;

  @OneToMany(() => Submission, (submission) => submission.lessonAttempt, {
    eager: false,
  })
  submissions: Submission[];
}
