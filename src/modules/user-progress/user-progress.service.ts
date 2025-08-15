import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserProgress } from './user-progress.entity';
import { UpdateUserProgressDto } from './user-progress.dto';

@Injectable()
export class UserProgressService {
  constructor(
    @Inject('USER_PROGRESS_REPOSITORY')
    private userProgressRepository: Repository<UserProgress>,
  ) {}

  async findByUserId(userId: string): Promise<UserProgress> {
    return this.userProgressRepository.findOne({
      where: { user: { id: userId } },
    });
  }

  async updateUserProgress(
    userId: string,
    userProgress: UpdateUserProgressDto,
  ): Promise<void> {
    await this.userProgressRepository.update(
      {
        user: { id: userId },
      },
      userProgress,
    );
  }
}
