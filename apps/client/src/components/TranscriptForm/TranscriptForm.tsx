import { useState, type ChangeEvent } from 'react';
import styles from './TranscriptForm.module.scss';
import { Sparkles } from 'lucide-react';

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
    <form onSubmit={handleSubmit} className={styles.form}>
      <label htmlFor="transcript-input" className={styles.label}>
        Текст встречи
      </label>
      <textarea
        name="transcript"
        id="transcript-input"
        className={styles.textarea}
        placeholder="Введите сюда расшифровку вашей встречи..."
        onChange={handleChange}
        value={transcript}
        disabled={isLoading}
      />
      <div className={styles.footer}>
        <span className={styles.hint}>
          {trimmedTranscript.length < 20
            ? `Минимум 20 символов (сейчас: ${trimmedTranscript.length})`
            : `Символов: ${trimmedTranscript.length} / 50 000`}
        </span>
        <button type="submit" className={styles.submitBtn} disabled={!isValid || isLoading}>
          <Sparkles size={18} />
          <span>{isLoading ? 'Анализируем...' : 'Анализировать'}</span>
        </button>
      </div>
    </form>
  );
}
