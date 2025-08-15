import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class StartLessonAttemptDto {
  @IsNotEmpty()
  @IsString()
  lessonId: string;
}
