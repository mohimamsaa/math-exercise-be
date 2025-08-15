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

@Injectable()
export class LessonService {
  constructor(
    @Inject('LESSON_REPOSITORY') private lessonRepository: Repository<Lesson>,
    private lessonAttemptService: LessonAttemptService,
    private submissionService: SubmissionService,
    private userProgressService: UserProgressService,
  ) {}

  async findAll(userId: string): Promise<Lesson[]> {
    return this.lessonRepository.find({
      where: {
        lessonAttempts: {
          userId,
        },
      },
      relations: ['lessonAttempts'],
      select: {
        id: true,
        title: true,
        lessonAttempts: {
          id: true,
        },
      },
    });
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

    if (!lessonAttempt.isCompleted) {
      const submissions =
        await this.submissionService.findSubmissionByAttemptId(attemptId);

      let correctCount = 0;
      let expEarned = 0;

      for (const submission of submissions) {
        if (submission.isCorrect) {
          correctCount++;
          expEarned += submission.xp_earned;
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
    }

    const userProgress = await this.userProgressService.findByUserId(
      lessonAttempt.userId,
    );

    if (userProgress && !lessonAttempt.isCompleted) {
      if (userProgress.lastSubmissionAt) {
        if (
          DateUtils.differenceInDays(
            userProgress.lastSubmissionAt,
            new Date(),
          ) === 1
        ) {
          userProgress.currentStreak++;
        } else {
          userProgress.currentStreak = 1;
        }
      } else {
        userProgress.currentStreak = 1;
      }

      if (userProgress.currentStreak > userProgress.longestStreak) {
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
    };
  }
}
