import { TagList } from '../../components/ui/Tag/Tag';
import type { ExperienceEntry } from '../../i18n/types';
import styles from './Experience.module.css';

interface ExperienceItemProps {
  entry: ExperienceEntry;
  tech: readonly string[];
  techLabel: string;
}

export function ExperienceItem({ entry, tech, techLabel }: ExperienceItemProps) {
  return (
    <li className={styles.item}>
      <header className={styles.itemHeader}>
        <div>
          <h3 className={styles.role}>{entry.role}</h3>
          <p className={styles.company}>
            {entry.company} · {entry.location}
          </p>
        </div>
        <p className={styles.period}>{entry.period}</p>
      </header>

      <ul className={styles.highlights}>
        {entry.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <TagList labels={tech} ariaLabel={techLabel} />
    </li>
  );
}
