import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from 'src/shared/model/base.entity';
import { LessonAttempt } from '../lesson-attempt/lesson-attempt.entity';
import { Problem } from '../problem/problem.entity';

@Entity({ name: 'submissions' })
export class Submission extends BaseEntity {
  @ManyToOne(() => LessonAttempt, (lessonAttempt) => lessonAttempt.id)
  lessonAttempt: LessonAttempt;

  @Column()
  lessonAttemptId: string;

  @ManyToOne(() => Problem, (problem) => problem.id)
  problem: Problem;

  @Column()
  problemId: string;

  @Column()
  answer: string;

  @Column()
  isCorrect: boolean;

  @Column()
  xp_earned: number;
}
