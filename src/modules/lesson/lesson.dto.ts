import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLessonDto {
  @ApiProperty({
    description: 'The id of the lesson',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @ApiProperty({
    description: 'The title of the lesson',
    example: 'Introduction to NestJS',
  })
  @IsNotEmpty()
  @IsString()
  title: string;
}

export class StreakDto {
  @IsNotEmpty()
  @IsNumber()
  current: number;

  @IsNotEmpty()
  @IsNumber()
  longest: number;
}

export class SubmitAttemptResponseDto {
  @IsNotEmpty()
  @IsNumber()
  correctCount: number;

  @IsNotEmpty()
  @IsNumber()
  earnedXp: number;

  @IsNotEmpty()
  @IsBoolean()
  totalExp: number;

  @IsNotEmpty()
  @IsNumber()
  streak: StreakDto;

  @IsNotEmpty()
  @IsNumber()
  isUpdatedStreak: boolean;

  @IsNotEmpty()
  @IsNumber()
  isUpdatedLongestStreak: boolean;
}

export class SubmitAttemptRequestDto {
  @IsNotEmpty()
  @IsString()
  lessonAttemptId: string;
}
