import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Submission } from './submission.entity';
import { SubmitAnswerDto } from './submission.dto';
import { PROBLEM_TYPE } from '../problem/problem.constant';
import { ProblemService } from '../problem/problem.service';
import { ProblemOptionService } from '../problem-option/problem-option.service';

@Injectable()
export class SubmissionService {
  constructor(
    @Inject('SUBMISSION_REPOSITORY')
    private submissionRepository: Repository<Submission>,
    private problemService: ProblemService,
    private problemOptionService: ProblemOptionService,
  ) {}

  async submitAnswer(payload: SubmitAnswerDto): Promise<Submission> {
    const existingSubmission = await this.findSubmissionByProblemIdAndAttemptId(
      payload.problemId,
      payload.lessonAttemptId,
    );

    if (existingSubmission) {
      throw new BadRequestException('Submission already exists');
    }

    const submission = new Submission();
    submission.lessonAttemptId = payload.lessonAttemptId;
    submission.problemId = payload.problemId;

    const problem = await this.problemService.getProblemById(payload.problemId);

    let isCorrect = false;
    if (problem.type === PROBLEM_TYPE.MULTIPLE_CHOICE) {
      const problemOptions =
        await this.problemOptionService.getProblemOptionsByProblemId(
          payload.problemId,
        );

      isCorrect = problemOptions.some(
        (option) => option.isCorrect && option.id === payload.answer,
      );
    } else if (problem.type === PROBLEM_TYPE.FILL_IN_THE_BLANK) {
      isCorrect = problem.answer === payload.answer;
    } else {
      throw new BadRequestException('Invalid problem type');
    }

    submission.isCorrect = isCorrect;
    submission.xp_earned = isCorrect ? 10 : 0;
    submission.answer = payload.answer;

    return this.submissionRepository.save(submission);
  }

  async findSubmissionByProblemIdAndAttemptId(
    problemId: string,
    attemptId: string,
  ): Promise<Submission> {
    return this.submissionRepository.findOne({
      where: {
        problemId,
        lessonAttemptId: attemptId,
      },
    });
  }

  async findSubmissionByAttemptId(attemptId: string): Promise<Submission[]> {
    return this.submissionRepository.find({
      where: {
        lessonAttemptId: attemptId,
      },
    });
  }
}
