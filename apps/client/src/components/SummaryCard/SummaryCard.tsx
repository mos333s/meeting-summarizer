import type { IAnalysisResult } from '@/types/meeting';
import styles from './SummaryCard.module.scss';
import { FileText } from 'lucide-react';

type SummaryCardProps = Pick<IAnalysisResult, 'title' | 'summary' | 'keyPoints'>;

export function SummaryCard({ title, summary, keyPoints }: SummaryCardProps) {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <FileText size={28} className={styles.icon} />
        <h2 className={styles.title}>{title}</h2>
      </div>
      <p className={styles.summary}>{summary}</p>
      {keyPoints.length > 0 && (
        <ul className={styles.list}>
          {keyPoints.map((keyPoint, index) => (
            <li key={index} className={styles.item}>
              {keyPoint}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
