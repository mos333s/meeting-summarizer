import type { IAnalysisResult } from '@/types/meeting';

type SummaryCardProps = Pick<IAnalysisResult, 'title' | 'summary' | 'keyPoints'>;

export function SummaryCard({ title, summary, keyPoints }: SummaryCardProps) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{summary}</p>
      {keyPoints.length > 0 && (
        <ul>
          {keyPoints.map((keyPoint, index) => (
            <li key={index}>{keyPoint}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
