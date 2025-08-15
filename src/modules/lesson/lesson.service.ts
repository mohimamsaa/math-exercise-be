import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Lesson } from './lesson.entity';

@Injectable()
export class LessonService {
  constructor(
    @Inject('LESSON_REPOSITORY') private lessonRepository: Repository<Lesson>,  
  ) {}

  async findAll(): Promise<Lesson[]> {
    return this.lessonRepository.find();
  }
}
