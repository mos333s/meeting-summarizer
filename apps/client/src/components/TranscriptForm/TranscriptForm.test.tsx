import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { TranscriptForm } from './TranscriptForm';

describe('TranscriptForm', () => {
  it('calls onSubmit with entered transcript when submitted', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(<TranscriptForm onSubmit={handleSubmit} isLoading={false} />);

    const textArea = screen.getByRole('textbox');
    const submitButton = screen.getByRole('button', { name: /анализ/i });

    await user.type(textArea, 'Алексей: Релиз в пятницу.');
    await user.click(submitButton);

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith('Алексей: Релиз в пятницу.');
  });

  it('disables submit button when transcript is empty', () => {
    render(<TranscriptForm onSubmit={vi.fn()} isLoading={false} />);

    const submitButton = screen.getByRole('button', { name: /анализ/i });

    expect(submitButton).toBeDisabled();
  });

  it('disables submit button while loading', () => {
    render(<TranscriptForm onSubmit={vi.fn()} isLoading={true} />);

    const submitButton = screen.getByRole('button', { name: /анализ/i });

    expect(submitButton).toBeDisabled();
  });
});
