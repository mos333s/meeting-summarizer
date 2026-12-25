import { ApiProperty } from '@nestjs/swagger';
import type {
  IActionItem,
  IMeetingAnalysisResult,
  TaskPriority,
} from '../../llm/interfaces/meeting-analysis.interface.js';

export class ActionItemDto implements IActionItem {
  @ApiProperty({ example: 'Завершить интеграционное тестирование API' })
  task: string;

  @ApiProperty({ example: 'Мария', nullable: true })
  assignee: string | null;

  @ApiProperty({ example: 'Четверг, 18:00', nullable: true })
  deadline: string | null;

  @ApiProperty({ enum: ['low', 'medium', 'high'], example: 'high' })
  priority: TaskPriority;
}

export class MeetingAnalysisResponseDto implements IMeetingAnalysisResult {
  @ApiProperty({ example: 'Подготовка к пятничному релизу' })
  title: string;

  @ApiProperty({
    example: 'Команда согласовала сроки завершения тестирования и подготовки к пятничному релизу.',
  })
  summary: string;

  @ApiProperty({
    type: [String],
    example: ['Релиз назначен на пятницу', 'Тестирование должно завершиться в четверг вечером'],
  })
  keyPoints: string[];

  @ApiProperty({ type: [ActionItemDto] })
  actionItems: ActionItemDto[];
}
