import { render, screen } from '@testing-library/react';
import { TaskList } from './TaskList';

describe('TaskList', () => {
  it('renders tasks with assignee, deadline, and priority badges', () => {
    const actionItems = [
      { task: 'Проверить форму', assignee: 'Мария', deadline: 'Среда', priority: 'high' as const },
      {
        task: 'Написать Dockerfile',
        assignee: 'Алексей',
        deadline: 'Пятница',
        priority: 'medium' as const,
      },
    ];

    render(<TaskList actionItems={actionItems} />);

    expect(screen.getByText('Проверить форму')).toBeInTheDocument();
    expect(screen.getByText('Мария')).toBeInTheDocument();
    expect(screen.getByText('Среда')).toBeInTheDocument();
    expect(screen.getByText('Высокий')).toBeInTheDocument();

    expect(screen.getByText('Написать Dockerfile')).toBeInTheDocument();
    expect(screen.getByText('Алексей')).toBeInTheDocument();
    expect(screen.getByText('Пятница')).toBeInTheDocument();
    expect(screen.getByText('Средний')).toBeInTheDocument();
  });

  it('renders tasks correctly without assignee and/or deadline', () => {
    const actionItems = [
      { task: 'Проверить форму', assignee: null, deadline: null, priority: 'high' as const },
    ];

    render(<TaskList actionItems={actionItems} />);

    expect(screen.getByText('Проверить форму')).toBeInTheDocument();
    expect(screen.getByText('Не назначен')).toBeInTheDocument();
    expect(screen.getByText('Без срока')).toBeInTheDocument();
    expect(screen.getByText('Высокий')).toBeInTheDocument();
  });

  it('renders "Задачи не обнаружены" if actionItems is empty', () => {
    render(<TaskList actionItems={[]} />);

    expect(screen.getByText('Задачи не обнаружены')).toBeInTheDocument();
  });
});
