import { useState, type ChangeEvent } from 'react';

interface ITranscriptFormProps {
  onSubmit: (transcript: string) => void;
  isLoading: boolean;
}

export function TranscriptForm({ onSubmit, isLoading }: ITranscriptFormProps) {
  const [transcript, setTranscript] = useState<string>('');
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setTranscript(e.target.value);
  };
  const trimmedTranscript = transcript.trim();
  const isValid = trimmedTranscript.length >= 20 && trimmedTranscript.length <= 50000;
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValid || isLoading) return;
    onSubmit(trimmedTranscript);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="transcript-input">Текст встречи</label>
      <textarea
        name="transcript"
        id="transcript-input"
        onChange={handleChange}
        value={transcript}
        disabled={isLoading}
      ></textarea>
      <button type="submit" disabled={!isValid || isLoading}>
        {isLoading ? 'Анализируем...' : 'Анализировать'}
      </button>
    </form>
  );
}
