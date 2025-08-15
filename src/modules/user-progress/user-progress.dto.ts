import { IsNotEmpty, IsNumber } from "class-validator";

export class UpdateUserProgressDto {
  @IsNotEmpty()
  @IsNumber()
  totalExp: number;

  @IsNotEmpty()
  @IsNumber()
  currentStreak: number;

  @IsNotEmpty()
  @IsNumber()
  longestStreak: number;
} 