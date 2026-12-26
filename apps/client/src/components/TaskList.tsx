import type { IAnalysisResult, TaskPriority } from '@/types/meeting';

type TaskListProps = Pick<IAnalysisResult, 'actionItems'>;

const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
};

export function TaskList({ actionItems }: TaskListProps) {
  return (
    <section>
      <h2>Задачи</h2>
      {actionItems.length > 0 ? (
        <ul>
          {actionItems.map((actionItem, index) => (
            <li key={index}>
              {actionItem.assignee ?? 'Не назначен'}, {actionItem.task} {actionItem.deadline ?? '-'}{' '}
              <span data-priority={actionItem.priority}>
                [{PRIORITY_LABELS[actionItem.priority]}]
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p>Задачи не обнаружены</p>
      )}
    </section>
  );
}
