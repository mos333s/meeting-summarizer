import styles from './MainContainer.module.scss';

interface IMainContainerProps {
  children: React.ReactNode;
}

export function MainContainer({ children }: IMainContainerProps) {
  return <section className={styles.container}>{children}</section>;
}
