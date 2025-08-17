import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Lesson } from './lesson.entity';
import {
  SubmitAttemptRequestDto,
  SubmitAttemptResponseDto,
} from './lesson.dto';
import { LessonAttemptService } from '../lesson-attempt/lesson-attempt.service';
import { SubmissionService } from '../submission/submission.service';
import { UserProgressService } from '../user-progress/user-progress.service';
import { DateUtils } from 'src/utils/date.utils';
import {
  PaginationOptionsDto,
  PaginationResponse,
} from 'src/shared/dto/pagination.dto';

@Injectable()
export class LessonService {
  constructor(
    @Inject('LESSON_REPOSITORY') private lessonRepository: Repository<Lesson>,
    private lessonAttemptService: LessonAttemptService,
    private submissionService: SubmissionService,
    private userProgressService: UserProgressService,
  ) {}

  async findAll(
    userId: string,
    pagination: PaginationOptionsDto,
  ): Promise<PaginationResponse<Lesson>> {
    const { page, size } = pagination;
    const [data, total] = await this.lessonRepository
      .createQueryBuilder('lesson')
      .leftJoinAndSelect(
        'lesson.lessonAttempts',
        'lessonAttempt',
        'lessonAttempt.userId = :userId',
        { userId },
      )
      .select(['lesson.id', 'lesson.title', 'lessonAttempt'])
      .skip((page - 1) * size)
      .take(size)
      .getManyAndCount();

    return {
      items: data,
      totalItems: total,
      totalPages: Math.ceil(total / size),
      page,
    };
  }

  async findById(id: string): Promise<Lesson> {
    return this.lessonRepository.findOne({
      where: {
        id,
      },
      relations: ['problems', 'problems.problemOptions'],
      select: {
        id: true,
        title: true,
        problems: {
          id: true,
          question: true,
          type: true,
          problemOptions: {
            id: true,
            option: true,
          },
        },
      },
    });
  }

  async submitAttempt(
    lessionId: string,
    submitAttemptRequestDto: SubmitAttemptRequestDto,
  ): Promise<SubmitAttemptResponseDto> {
    const attemptId = submitAttemptRequestDto.lessonAttemptId;

    const lessonAttempt =
      await this.lessonAttemptService.findByLessonIdAndAttemptId(
        lessionId,
        attemptId,
      );

    let isUpdateLessonAttempt = false;
    if (!lessonAttempt.isCompleted) {
      const submissions =
        await this.submissionService.findSubmissionByAttemptId(attemptId);

      let correctCount = 0;
      let expEarned = 0;

      for (const submission of submissions) {
        if (submission.isCorrect) {
          correctCount++;
          expEarned += submission.xpEarned;
        }
      }

      lessonAttempt.correctCount = correctCount;
      lessonAttempt.earnedXp = expEarned;
      lessonAttempt.isCompleted = true;
      lessonAttempt.completedAt = new Date();

      await this.lessonAttemptService.updateLessonAttempt(
        attemptId,
        lessonAttempt,
      );

      isUpdateLessonAttempt = true;
    }

    const userProgress = await this.userProgressService.findByUserId(
      lessonAttempt.userId,
    );

    let isUpdatedStreak = false;
    let isUpdatedLongestStreak = false;

    if (userProgress && isUpdateLessonAttempt) {
      if (userProgress.lastSubmissionAt) {
        console.log(new Date())
        console.log(DateUtils.differenceInDays(
          new Date(),
          userProgress.lastSubmissionAt,
        ))
        if (
          DateUtils.differenceInDays(
            new Date(),
            userProgress.lastSubmissionAt,
          ) > 0
        ) {
          userProgress.currentStreak++;
          isUpdatedStreak = true;
        } else {
          isUpdatedStreak = false;
          userProgress.currentStreak = 1;
        }
      } else {
        isUpdatedStreak = true;
        userProgress.currentStreak = 1;
      }

      if (userProgress.currentStreak > userProgress.longestStreak) {
        isUpdatedLongestStreak = true;
        userProgress.longestStreak = userProgress.currentStreak;
      }

      userProgress.totalExp += lessonAttempt.earnedXp;
      userProgress.lastSubmissionAt = new Date();
      await this.userProgressService.updateUserProgress(
        lessonAttempt.userId,
        userProgress,
      );
    }

    return {
      correctCount: lessonAttempt.correctCount,
      earnedXp: lessonAttempt.earnedXp,
      totalExp: userProgress.totalExp,
      streak: {
        current: userProgress.currentStreak,
        longest: userProgress.longestStreak,
      },
      isUpdatedStreak,
      isUpdatedLongestStreak,
    };
  }
}
