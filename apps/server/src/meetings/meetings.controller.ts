import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiBadRequestResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { GeminiService } from '../llm/gemini.service.js';
import { AnalyzeMeetingDto } from './dto/analyze-meeting.dto.js';
import { MeetingAnalysisResponseDto } from './dto/meeting-analysis-response.dto.js';

@ApiTags('Meetings')
@Controller('meetings')
export class MeetingsController {
  constructor(private readonly geminiService: GeminiService) {}

  @Post('analyze')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Analyze meeting transcript and extract summary and action items' })
  @ApiOkResponse({ type: MeetingAnalysisResponseDto })
  @ApiBadRequestResponse({ description: 'Validation error' })
  async analyze(@Body() dto: AnalyzeMeetingDto): Promise<MeetingAnalysisResponseDto> {
    return this.geminiService.analyzeTranscript(dto.transcript, dto.language);
  }
}
