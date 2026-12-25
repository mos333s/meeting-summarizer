import { GoogleGenAI, Type, type Schema } from '@google/genai';
import {
  Injectable,
  InternalServerErrorException,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { IMeetingAnalysisResult } from './interfaces/meeting-analysis.interface.ts';

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: 'Short, descriptive title of the meeting',
    },
    summary: {
      type: Type.STRING,
      description: 'Concise 2-4 sentence executive summary of the meeting',
    },
    keyPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Main decisions, conclusions, or discussion highlights',
    },
    actionItems: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          task: {
            type: Type.STRING,
            description: 'Clear, actionable task description',
          },
          assignee: {
            type: Type.STRING,
            nullable: true,
            description: 'Person responsible for the task, or null if not mentioned',
          },
          deadline: {
            type: Type.STRING,
            nullable: true,
            description: 'Due date or timeframe if mentioned, otherwise null',
          },
          priority: {
            type: Type.STRING,
            enum: ['low', 'medium', 'high'],
            description: 'Estimated task priority based on urgency and context',
          },
        },
        required: ['task', 'assignee', 'deadline', 'priority'],
      },
      description: 'List of concrete tasks extracted from the transcript',
    },
  },
  required: ['title', 'summary', 'keyPoints', 'actionItems'],
};

@Injectable()
export class GeminiService {
  private readonly logger = new Logger(GeminiService.name);
  private readonly ai: GoogleGenAI | null;
  private readonly model: string;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    this.model = this.configService.get<string>('GEMINI_MODEL') || 'gemini-3.5-flash-lite';
    this.ai = apiKey ? new GoogleGenAI({ apiKey }) : null;
  }

  async analyzeTranscript(
    transcript: string,
    language: 'ru' | 'en' | 'auto' = 'auto',
  ): Promise<IMeetingAnalysisResult> {
    if (!this.ai) {
      this.logger.error('GEMINI_API_KEY is not configured');
      throw new InternalServerErrorException('LLM service is not configured');
    }

    const languageInstruction =
      language === 'auto'
        ? 'Respond in the same language as the meeting transcript.'
        : `Respond strictly in ${language === 'ru' ? 'Russian' : 'English'}.`;

    try {
      const response = await this.ai.models.generateContent({
        model: this.model,
        contents: transcript,
        config: {
          systemInstruction: [
            'You are an expert executive assistant that analyzes meeting transcripts.',
            'Extract a concise summary, key discussion points, and concrete action items.',
            'Do not invent facts, assignees, or deadlines not present in the transcript.',
          ].join(' '),
          responseMimeType: 'application/json',
          responseSchema: analysisSchema,
          temperature: 0.2,
        },
      });

      if (!response.text) {
        throw new Error('Empty response recived from Gemini');
      }

      return JSON.parse(response.text) as IMeetingAnalysisResult;
    } catch (error) {
      this.logger.error('Failed to analyze transcript via Gemini', error);
      throw new ServiceUnavailableException(
        'Failed to process transcript with AI service. Please try again later.',
      );
    }
  }
}
