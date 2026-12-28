import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import App from './App';
import { useAnalyzeMeeting } from './hooks/useAnalyzeMeeting';

vi.mock('./hooks/useAnalyzeMeeting');

describe('App', () => {
  const mockAnalyze = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loader while analyzing transcript', () => {
    vi.mocked(useAnalyzeMeeting).mockReturnValue({
      data: null,
      isLoading: true,
      error: null,
      analyze: mockAnalyze,
    });

    render(<App />);

    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText(/обрабатываем встречу/i)).toBeInTheDocument();
  });

  it('shows ErrorAlert when API request fails', () => {
    vi.mocked(useAnalyzeMeeting).mockReturnValue({
      data: null,
      isLoading: false,
      error: 'Network Error',
      analyze: mockAnalyze,
    });

    render(<App />);

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Network Error')).toBeInTheDocument();
  });

  it('renders SummaryCard and TaskList when analysis succeeds', () => {
    vi.mocked(useAnalyzeMeeting).mockReturnValue({
      data: {
        title: 'Синхронизация по релизу',
        summary: 'Команда обсудила сроки выкатки новой версии.',
        keyPoints: ['Релиз запланирован на пятницу'],
        actionItems: [
          {
            task: 'Подготовить сборку',
            assignee: 'Алексей',
            deadline: 'Пятница',
            priority: 'high',
          },
        ],
      },
      isLoading: false,
      error: null,
      analyze: mockAnalyze,
    });

    render(<App />);

    expect(screen.getByText('Результат')).toBeInTheDocument();
    expect(screen.getByText('Синхронизация по релизу')).toBeInTheDocument();
    expect(screen.getByText('Подготовить сборку')).toBeInTheDocument();
  });
});
