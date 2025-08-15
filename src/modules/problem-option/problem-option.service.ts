import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { ProblemOption } from './problem-option.entity';

@Injectable()
export class ProblemOptionService {
  constructor(
    @Inject('PROBLEM_OPTION_REPOSITORY')
    private problemOptionRepository: Repository<ProblemOption>,
  ) {}

  async getProblemOptionsByProblemId(
    problemId: string,
  ): Promise<ProblemOption[]> {
    return this.problemOptionRepository.find({
      where: {
        problemId,
      },
    });
  }
}
