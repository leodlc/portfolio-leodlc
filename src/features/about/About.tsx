import { Section } from '../../components/ui/Section/Section';
import { useTranslation } from '../../i18n/useTranslation';
import styles from './About.module.css';

export function About() {
  const { t } = useTranslation();

  return (
    <Section id="about" title={t.about.title}>
      <div className={styles.layout}>
        <div className={styles.text}>
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className={styles.stats}>
          {t.about.stats.map((stat) => (
            <div key={stat.value} className={styles.stat}>
              <dt className={styles.statValue}>{stat.value}</dt>
              <dd className={styles.statLabel}>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
