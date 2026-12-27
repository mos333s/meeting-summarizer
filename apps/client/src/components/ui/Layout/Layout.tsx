import styles from './Layout.module.scss';
import headerLogo from '../../../assets/header_logo.png';

interface ILayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: ILayoutProps) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <img src={headerLogo} alt="MeetingSummarizer" className={styles.logo} />
      </header>
      <main className={styles.main}>
        <div className={styles.container}>{children}</div>
      </main>
    </div>
  );
}
