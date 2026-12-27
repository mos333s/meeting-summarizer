import { AlertCircle } from 'lucide-react';
import styles from './ErrorAlert.module.scss';

interface IErrorAlertProps {
  error: string;
}

export function ErrorAlert({ error }: IErrorAlertProps) {
  return (
    <div className={styles.container} role="alert">
      <AlertCircle size={28} className={styles.icon} />
      <span className={styles.error}>{error}</span>
    </div>
  );
}
