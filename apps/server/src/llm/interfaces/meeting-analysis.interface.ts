export type TaskPriority = 'low' | 'medium' | 'high';

export interface IActionItem {
  task: string;
  assignee: string | null;
  deadline: string | null;
  priority: TaskPriority;
}

export interface IMeetingAnalysisResult {
  title: string;
  summary: string;
  keyPoints: string[];
  actionItems: IActionItem[];
}
