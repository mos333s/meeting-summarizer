export type OutputLanguage = 'ru' | 'en' | 'auto';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface IAnalyzeRequest {
  transcript: string;
  language?: OutputLanguage;
}

export interface IActionItem {
  task: string;
  assignee: string | null;
  deadline: string | null;
  priority: TaskPriority;
}

export interface IAnalysisResult {
  title: string;
  summary: string;
  keyPoints: string[];
  actionItems: IActionItem[];
}
