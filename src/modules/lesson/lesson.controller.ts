import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { LessonService } from './lesson.service';
import { Lesson } from './lesson.entity';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import {
  SubmitAttemptRequestDto,
  SubmitAttemptResponseDto,
} from './lesson.dto';
import {
  PaginationOptionsDto,
  PaginationResponse,
} from 'src/shared/dto/pagination.dto';

@Controller('lessons')
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}

  @Get()
  @ApiOperation({ summary: 'Get all lessons' })
  @ApiResponse({
    status: 200,
    description: 'Return all lessons By UserId',
    type: [Lesson],
  })
  async findAll(
    @Headers('User-Id') userId: string,
    @Query() pagination: PaginationOptionsDto,
  ): Promise<PaginationResponse<Lesson>> {
    return this.lessonService.findAll(userId, pagination);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a lesson by id' })
  @ApiResponse({
    status: 200,
    description: 'Return a lesson by id',
    type: Lesson,
  })
  async findById(@Param('id') id: string): Promise<Lesson> {
    return this.lessonService.findById(id);
  }

  @Post(':id/submit')
  @ApiOperation({ summary: 'Submit a lesson attempt' })
  @ApiResponse({
    status: 200,
    description: 'Return a lesson attempt',
    type: SubmitAttemptResponseDto,
  })
  async submitAttempt(
    @Param('id') id: string,
    @Body() submitAttemptRequestDto: SubmitAttemptRequestDto,
  ): Promise<SubmitAttemptResponseDto> {
    return this.lessonService.submitAttempt(id, submitAttemptRequestDto);
  }
}
