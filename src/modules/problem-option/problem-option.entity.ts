import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from 'src/shared/model/base.entity';
import { Problem } from '../problem/problem.entity';

@Entity({ name: 'problem_options' })
export class ProblemOption extends BaseEntity {
  @Column()
  option: string;

  @ManyToOne(() => Problem, (problem) => problem.id)
  problem: Problem;

  @Column()
  isCorrect: boolean;

  @Column()
  problemId: string;
}
