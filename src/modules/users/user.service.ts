import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import {
  PaginationOptionsDto,
  PaginationResponse,
} from 'src/shared/dto/pagination.dto';

@Injectable()
export class UserService {
  constructor(
    @Inject('USER_REPOSITORY')
    private userRepository: Repository<User>,
  ) {}

  async findById(id: string): Promise<User> {
    return this.userRepository.findOne({
      where: { id },
      relations: ['userProgress'],
    });
  }

  async findAll(
    pagination: PaginationOptionsDto,
  ): Promise<PaginationResponse<User>> {
    const [users, total] = await this.userRepository.findAndCount({
      skip: (pagination.page - 1) * pagination.size,
      take: pagination.size,
    });

    return {
      items: users,
      totalItems: total,
      totalPages: Math.ceil(total / pagination.size),
      page: pagination.page,
    };
  }
}
