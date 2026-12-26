import { jest } from '@jest/globals';
import { type INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { GeminiService } from '../src/llm/gemini.service.js';
import { IMeetingAnalysisResult } from '@/llm/interfaces/meeting-analysis.interface.js';

describe('Meeting Controller (e2e)', () => {
  let app: INestApplication<App>;
  const mockGeminiService = {
    analyzeTranscript: jest.fn<() => Promise<IMeetingAnalysisResult>>(),
  };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(GeminiService)
      .useValue(mockGeminiService)
      .compile();

    app = moduleRef.createNestApplication();

    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => jest.clearAllMocks());

  it('POST /api/meetings/analyze should return 200 and structured meeting analysis for a valid transcript', async () => {
    const mockResponse = {
      title: 'Обсуждение релиза',
      summary: 'Команда обсудила подготовку к релизу в пятницу',
      keyPoints: ['Релиз в пятницу'],
      actionItems: [
        {
          task: 'Закончить тесты',
          assignee: 'Мария',
          deadline: 'Четверг',
          priority: 'high' as const,
        },
      ],
    };

    mockGeminiService.analyzeTranscript.mockResolvedValueOnce(mockResponse);

    const response = await request(app.getHttpServer())
      .post('/api/meetings/analyze')
      .send({
        transcript:
          'Алексей: Всем привет! Давайте обсудим релиз в пятницу. Мария: Я закончу тесты.',
        language: 'ru',
      })
      .expect(200);

    expect(response.body).toEqual(mockResponse);
    expect(mockGeminiService.analyzeTranscript).toHaveBeenCalledTimes(1);
  });

  it('POST /api/meetings/analyze should return 400 Bad Request if transcript is empty or too small', async () => {
    const emptyTranscript = '';
    const smallTranscript = 'Обсудим задачу';

    await request(app.getHttpServer())
      .post('/api/meetings/analyze')
      .send({
        transcript: emptyTranscript,
      })
      .expect(400);

    await request(app.getHttpServer())
      .post('/api/meetings/analyze')
      .send({
        transcript: smallTranscript,
      })
      .expect(400);

    expect(mockGeminiService.analyzeTranscript).not.toHaveBeenCalled();
  });

  it('POST /api/meetings/analyze should return 400 Bad Request if request object has additional fields', async () => {
    await request(app.getHttpServer())
      .post('/api/meetings/analyze')
      .send({
        transcript:
          'Алексей: Всем привет! Давайте обсудим релиз в пятницу. Мария: Я закончу тесты.',
        companyName: 'SomeCompanyName',
      })
      .expect(400);

    expect(mockGeminiService.analyzeTranscript).not.toHaveBeenCalled();
  });
});
