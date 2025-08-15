import { Controller, Get, Headers } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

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
}
