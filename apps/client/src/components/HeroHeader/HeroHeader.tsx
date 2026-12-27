import { CalendarCheck2 } from 'lucide-react';
import heroIllustration from '../../assets/hero_illustration.png';
import styles from './HeroHeader.module.scss';

export function HeroHeader() {
  return (
    <section className={styles.hero}>
      <div className={styles.main}>
        <div className={styles.iconWrapper} aria-hidden="true">
          <CalendarCheck2 size={44} strokeWidth={1.75} />
        </div>
        <div className={styles.content}>
          <h1 className={styles.title}>Анализ встреч</h1>
          <p className={styles.subtitle}>
            Получите краткое резюме и список задач из расшифровки встречи
          </p>
        </div>
      </div>

      <img src={heroIllustration} alt="" aria-hidden="true" className={styles.illustration} />
    </section>
  );
}
