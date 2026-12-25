import { Module } from '@nestjs/common';
import { GeminiService } from '../llm/gemini.service.js';
import { MeetingsController } from './meetings.controller.js';

@Module({
  controllers: [MeetingsController],
  providers: [GeminiService],
})
export class MeetingsModule {}
