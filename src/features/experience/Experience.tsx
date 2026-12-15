import { Section } from '../../components/ui/Section/Section';
import { experienceTech } from '../../data/profile';
import { useTranslation } from '../../i18n/useTranslation';
import styles from './Experience.module.css';
import { ExperienceItem } from './ExperienceItem';

export function Experience() {
  const { t } = useTranslation();

  return (
    <Section id="experience" title={t.experience.title}>
      <ol className={styles.timeline}>
        {t.experience.items.map((entry) => (
          <ExperienceItem
            key={entry.id}
            entry={entry}
            tech={experienceTech[entry.id]}
            techLabel={t.experience.techLabel}
          />
        ))}
      </ol>
    </Section>
  );
}
