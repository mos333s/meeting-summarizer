import { Loader2 } from 'lucide-react';
import styles from './Loader.module.scss';

export function Loader() {
  return (
    <div className={styles.loader} role="status" aria-live="polite">
      <Loader2 size={28} className={styles.spinner} />

      <div className={styles.info}>
        <p className={styles.title}>Обрабатываем встречу...</p>
        <span className={styles.subtitle}>Это может занять до 30 секунд</span>
      </div>
    </div>
  );
}
