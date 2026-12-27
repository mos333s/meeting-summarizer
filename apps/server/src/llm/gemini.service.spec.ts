import { jest } from '@jest/globals';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import { GeminiService } from './gemini.service.js';
import { InternalServerErrorException, ServiceUnavailableException } from '@nestjs/common';

describe('GeminiService', () => {
  let service: GeminiService;
  let mockGenerateContent: ReturnType<typeof jest.fn>;

  beforeEach(async () => {
    mockGenerateContent = jest.fn();

    const module = await Test.createTestingModule({
      providers: [
        GeminiService,
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn((key: string) => {
              if (key === 'GEMINI_API_KEY') return 'test-api-key';
              if (key === 'GEMINI_MODEL') return 'gemini-3.5-flash-lite';
              return undefined;
            }),
          },
        },
      ],
    }).compile();

    service = module.get(GeminiService);

    (service as unknown as { ai: { models: { generateContent: jest.Mock } } }).ai = {
      models: { generateContent: mockGenerateContent },
    };
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should throw ServiceUnavailableException if the external API fails', async () => {
    mockGenerateContent.mockRejectedValueOnce(new Error('API Timeout'));

    await expect(
      service.analyzeTranscript('Алексей: Привет, обсудим задачи на завтра.'),
    ).rejects.toThrow(ServiceUnavailableException);
  });

  it('should throw InternalServerErrorException if "GEMINI_API_KEY" is missing', async () => {
    const emptyConfigService = {
      get: jest.fn(),
    };
    const serviceWithoutKey = new GeminiService(emptyConfigService as unknown as ConfigService);

    await expect(
      serviceWithoutKey.analyzeTranscript('Алексей: Привет, обсудим задачи на завтра.'),
    ).rejects.toThrow(InternalServerErrorException);
  });

  it('should parse and return structured analysis for a valid transcript', async () => {
    const transcript = 'Алексей: Релиз в пятницу. Мария: Я закончу тесты в четверг.';
    const expectedResult = {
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

    mockGenerateContent.mockResolvedValueOnce({
      text: JSON.stringify(expectedResult),
    });

    const result = await service.analyzeTranscript(transcript, 'ru');

    expect(result).toEqual(expectedResult);
    expect(mockGenerateContent).toHaveBeenCalledTimes(1);
    expect(mockGenerateContent).toHaveBeenCalledWith(
      expect.objectContaining({
        model: 'gemini-3.5-flash-lite',
        contents: transcript,
      }),
    );
  });

  it('should return summary with empty actionItems array', async () => {
    const transcript =
      'Алексей: Привет. Какая у вас сегодня погода? Мария: У нас солнечно, а у вас? Алексей: Тоже.';
    const expectedResult = {
      title: 'Обсуждение погоды',
      summary: 'Команда обсудила погоду',
      keyPoints: ['Погода'],
      actionItems: [],
    };

    mockGenerateContent.mockResolvedValueOnce({
      text: JSON.stringify(expectedResult),
    });

    const result = await service.analyzeTranscript(transcript, 'ru');

    expect(result).toEqual(expectedResult);
    expect(result.actionItems).toHaveLength(0);
  });

  describe('Regression: Language & Priority determinism', () => {
    it('should pass explicit language instruction to systemInstruction when language is "ru" or "en"', async () => {
      mockGenerateContent.mockResolvedValueOnce({
        text: JSON.stringify({
          title: 'Test',
          summary: 'Test',
          keyPoints: [],
          actionItems: [],
        }),
      });

      await service.analyzeTranscript('Some transcript', 'ru');

      const callArgs = mockGenerateContent.mock.calls[0][0] as {
        config: { systemInstruction: string };
      };

      expect(callArgs.config.systemInstruction).toContain('Russian');
    });

    it('should instruct model to match transcript language when language is "auto"', async () => {
      mockGenerateContent.mockResolvedValueOnce({
        text: JSON.stringify({
          title: 'Test',
          summary: 'Test',
          keyPoints: [],
          actionItems: [],
        }),
      });

      await service.analyzeTranscript('Текст встречи', 'auto');

      const callArgs = mockGenerateContent.mock.calls[0][0] as {
        config: { systemInstruction: string };
      };

      expect(callArgs.config.systemInstruction).toMatch(
        /detect the language of the meeting transcript/i,
      );
      expect(callArgs.config.systemInstruction).toMatch(/exact same language/i);
    });

    it('should provide strict priority criteria rubric in responseSchema and systemInstruction', async () => {
      mockGenerateContent.mockResolvedValueOnce({
        text: JSON.stringify({
          title: 'Test',
          summary: 'Test',
          keyPoints: [],
          actionItems: [],
        }),
      });

      await service.analyzeTranscript('Текст встречи', 'auto');

      const callArgs = mockGenerateContent.mock.calls[0][0] as {
        config: {
          systemInstruction: string;
          responseSchema: {
            properties: {
              actionItems: {
                items: {
                  properties: {
                    priority: { description: string; enum: string[] };
                  };
                };
              };
            };
          };
        };
      };

      const prioritySchema =
        callArgs.config.responseSchema.properties.actionItems.items.properties.priority;

      expect(prioritySchema.enum).toEqual(['low', 'medium', 'high']);
      expect(prioritySchema.description).toContain('high');
      expect(prioritySchema.description).toContain('medium');
      expect(prioritySchema.description).toContain('low');
    });
  });
});
