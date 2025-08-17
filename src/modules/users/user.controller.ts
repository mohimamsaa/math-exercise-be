import { Controller, Get, Headers, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  PaginationOptionsDto,
  PaginationResponse,
} from 'src/shared/dto/pagination.dto';

@Controller('profile')
@ApiTags('profile')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('')
  @ApiOperation({ summary: 'Get user profile' })
  @ApiResponse({ status: 200, description: 'Return user profile', type: User })
  async findById(@Headers('User-Id') userId: string): Promise<User> {
    return this.userService.findById(userId);
  }

  @Get('all')
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'Return all users', type: [User] })
  async findAll(
    @Query() pagination: PaginationOptionsDto,
  ): Promise<PaginationResponse<User>> {
    return this.userService.findAll(pagination);
  }
}
