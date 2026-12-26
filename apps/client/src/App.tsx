import { SummaryCard } from './components/SummaryCard';
import { TaskList } from './components/TaskList';
import { TranscriptForm } from './components/TranscriptForm';
import { useAnalyzeMeeting } from './hooks/useAnalyzeMeeting';

function App() {
  const { data, isLoading, error, analyze } = useAnalyzeMeeting();

  return (
    <main>
      <h1>Анализ встреч</h1>
      <TranscriptForm onSubmit={analyze} isLoading={isLoading} />
      {isLoading && <div role="status">Обрабатываем встречу... Это может занять до 30 секунд</div>}
      {error && <div role="alert">{error}</div>}
      {data && (
        <div>
          <SummaryCard title={data.title} summary={data.summary} keyPoints={data.keyPoints} />
          <TaskList actionItems={data.actionItems} />
        </div>
      )}
    </main>
  );
}

export default App;
