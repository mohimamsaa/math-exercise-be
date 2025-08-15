import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Problem } from './problem.entity';

@Injectable()
export class ProblemService {
  constructor(
    @Inject('PROBLEM_REPOSITORY')
    private problemRepository: Repository<Problem>,
  ) {}

  async getProblemById(id: string): Promise<Problem> {
    return this.problemRepository.findOne({
      where: {
        id,
      },
    });
  }
}
