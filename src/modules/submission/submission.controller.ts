import { Body, Controller, Param, Post } from '@nestjs/common';
import { SubmissionService } from './submission.service';
import { SubmitAnswerDto } from './submission.dto';

@Controller('submit')
export class SubmissionController {
  constructor(private readonly submissionService: SubmissionService) {}

  @Post('answer')
  async submitAnswer(@Body() payload: SubmitAnswerDto) {
    return this.submissionService.submitAnswer(payload);
  }
}
