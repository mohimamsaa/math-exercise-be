import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from 'src/shared/model/base.entity';
import { LessonAttempt } from '../lesson-attempt/lesson-attempt.entity';
import { Problem } from '../problem/problem.entity';

@Entity({ name: 'lessons' })
export class Lesson extends BaseEntity {
  @Column()
  title: string;

  @OneToMany(() => LessonAttempt, (lessonAttempt) => lessonAttempt.lesson)
  lessonAttempts: LessonAttempt[];

  @OneToMany(() => Problem, (problem) => problem.lesson)
  problems: Problem[];
}
