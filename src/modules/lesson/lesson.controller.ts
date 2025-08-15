import { Controller, Get } from '@nestjs/common';
import { LessonService } from './lesson.service';
import { Lesson } from './lesson.entity';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('lessons')
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}

  @Get()
  @ApiOperation({ summary: 'Get all lessons' })
  @ApiResponse({
    status: 200,
    description: 'Return all lessons',
    type: [Lesson],
  })
  async findAll(): Promise<Lesson[]> {
    return this.lessonService.findAll();
  }
}
