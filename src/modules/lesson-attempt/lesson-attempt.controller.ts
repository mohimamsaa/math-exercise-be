import { Body, Controller, Get, Headers, Param, Post } from '@nestjs/common';
import { LessonAttemptService } from './lesson-attempt.service';
import { LessonAttempt } from './lesson-attempt.entity';
import { StartLessonAttemptDto } from './lesson-attempt.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('lesson-attempts')
export class LessonAttemptController {
  constructor(private readonly lessonAttemptService: LessonAttemptService) {}

  @Post('/start')
  @ApiOperation({ summary: 'Start a lesson attempt' })
  @ApiResponse({
    status: 201,
    description: 'Lesson attempt started successfully',
    type: LessonAttempt,
  })
  async startLessonAttempt(
    @Headers('User-Id') userId: string,
    @Body() startLessonAttemptDto: StartLessonAttemptDto,
  ): Promise<LessonAttempt> {
    return this.lessonAttemptService.createLessonAttempt(
      userId,
      startLessonAttemptDto,
    );
  }

  @Get('/:lessonId')
  @ApiOperation({ summary: 'Get lesson attempt by lesson ID' })
  @ApiResponse({
    status: 200,
    description: 'Lesson attempt retrieved successfully',
    type: LessonAttempt,
  })
  async getLessonAttemptByLessonId(
    @Headers('User-Id') userId: string,
    @Param('lessonId') lessonId: string,
  ): Promise<LessonAttempt> {
    return this.lessonAttemptService.findByUserIdAndLessonId(userId, lessonId);
  }
}
