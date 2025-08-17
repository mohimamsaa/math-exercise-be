import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';
import { PROBLEM_TYPE } from './problem.constant';
import { Lesson } from '../lesson/lesson.entity';
import { BaseEntity } from 'src/shared/model/base.entity';
import { ProblemOption } from '../problem-option/problem-option.entity';

@Entity({ name: 'problems' })
export class Problem extends BaseEntity {
  @Column()
  question: string;

  @Column()
  type: PROBLEM_TYPE;

  @Column({
    nullable: true,
  })
  answer: string;

  @ManyToOne(() => Lesson, (lesson) => lesson.id, {
    eager: false,
  })
  lesson: Lesson;

  @Column()
  lessonId: string;

  @OneToMany(() => ProblemOption, (problemOption) => problemOption.problem)
  problemOptions: ProblemOption[];
}
