import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { LessonAttempt } from './lesson-attempt.entity';
import { StartLessonAttemptDto } from './lesson-attempt.dto';

@Injectable()
export class LessonAttemptService {
  constructor(
    @Inject('LESSON_ATTEMPT_REPOSITORY')
    private lessonAttemptRepository: Repository<LessonAttempt>,
  ) {}

  async findByLessonIdAndAttemptId(
    lessonId: string,
    attemptId: string,
  ): Promise<LessonAttempt> {
    return this.lessonAttemptRepository.findOne({
      where: { lessonId, id: attemptId },
    });
  }

  async createLessonAttempt(
    userId: string,
    startLessonAttemptDto: StartLessonAttemptDto,
  ): Promise<LessonAttempt> {
    const lessonAttempt = new LessonAttempt();
    lessonAttempt.userId = userId;
    lessonAttempt.lessonId = startLessonAttemptDto.lessonId;
    return this.lessonAttemptRepository.save(lessonAttempt);
  }

  async updateLessonAttempt(
    id: string,
    lessonAttempt: LessonAttempt,
  ): Promise<void> {
    await this.lessonAttemptRepository.update(id, lessonAttempt);
  }
}
