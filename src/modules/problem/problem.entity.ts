import { Entity, Column, ManyToOne } from 'typeorm';
import { PROBLEM_TYPE } from './problem.constant';
import { Lesson } from '../lesson/lesson.entity';
import { BaseEntity } from 'src/shared/model/base.entity';

@Entity({ name: 'problems' })
export class Problem extends BaseEntity {
  @Column()
  question: string;

  @Column()
  type: PROBLEM_TYPE;

  @Column()
  answer: string;

  @ManyToOne(() => Lesson, (lesson) => lesson.id)
  lesson: Lesson;

  @Column()
  lessonId: string;
}
