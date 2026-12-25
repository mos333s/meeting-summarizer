import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class AnalyzeMeetingDto {
  @ApiProperty({
    description: 'Raw meeting transcript text',
    minLength: 20,
    maxLength: 50000,
    example:
      'Алексей: Всем привет! Давайте обсудим релиз в пятницу. Мария: Я закончу тесты к четвергу вечеру.',
  })
  @IsString()
  @MinLength(20, { message: 'Транскрипт слишком короткий (минимум 20 символов)' })
  @MaxLength(50000, { message: 'Транскрипт слишком длинный (максимум 50 000 символов)' })
  transcript: string;

  @ApiPropertyOptional({
    description: 'Output language for summary and tasks',
    enum: ['ru', 'en', 'auto'],
    default: 'auto',
  })
  @IsOptional()
  @IsIn(['ru', 'en', 'auto'])
  language?: 'ru' | 'en' | 'auto';
}
