import type { IAnalysisResult, TaskPriority } from '@/types/meeting';
import styles from './TaskList.module.scss';
import { Calendar, ListChecks, User } from 'lucide-react';

type TaskListProps = Pick<IAnalysisResult, 'actionItems'>;

const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
};

export function TaskList({ actionItems }: TaskListProps) {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <ListChecks size={28} className={styles.icon} />
        <h2 className={styles.title}>Задачи</h2>
      </div>
      {actionItems.length > 0 ? (
        <ul className={styles.list}>
          {actionItems.map((actionItem, index) => (
            <li key={index} className={styles.item}>
              <p className={styles.taskText}>{actionItem.task}</p>
              <div className={styles.meta}>
                <span className={styles.assignee}>
                  <User size={14} />
                  {actionItem.assignee ?? 'Не назначен'}
                </span>
                <span className={styles.deadline}>
                  <Calendar size={14} />
                  {actionItem.deadline ?? 'Без срока'}
                </span>
                <span className={styles.priority} data-priority={actionItem.priority}>
                  {PRIORITY_LABELS[actionItem.priority]}
                </span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>Задачи не обнаружены</p>
      )}
    </section>
  );
}
