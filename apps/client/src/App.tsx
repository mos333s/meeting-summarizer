import { HeroHeader } from './components/HeroHeader/HeroHeader';
import { SummaryCard } from './components/SummaryCard/SummaryCard';
import { TaskList } from './components/TaskList/TaskList';
import { TranscriptForm } from './components/TranscriptForm/TranscriptForm';
import { ErrorAlert } from './components/ui/ErrorAlert/ErrorAlert';
import { Layout } from './components/ui/Layout/Layout';
import { Loader } from './components/ui/Loader/Loader';
import { MainContainer } from './components/ui/MainContainer/MainContainer';
import { useAnalyzeMeeting } from './hooks/useAnalyzeMeeting';
import styles from './App.module.scss';
import { CheckCircle2 } from 'lucide-react';

function App() {
  const { data, isLoading, error, analyze } = useAnalyzeMeeting();

  return (
    <Layout>
      <MainContainer>
        <HeroHeader />
        <TranscriptForm onSubmit={analyze} isLoading={isLoading} />
        {isLoading && <Loader />}
        {error && <ErrorAlert error={error} />}
        {data && (
          <div className={styles.resultSection}>
            <div className={styles.header}>
              <CheckCircle2 size={28} className={styles.icon} />
              <span className={styles.title}>Результат</span>
            </div>
            <div className={styles.content}>
              <SummaryCard title={data.title} summary={data.summary} keyPoints={data.keyPoints} />
              <TaskList actionItems={data.actionItems} />
            </div>
          </div>
        )}
      </MainContainer>
    </Layout>
  );
}

export default App;
