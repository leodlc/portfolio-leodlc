import type { ReactNode } from 'react';
import type { SectionId } from '../../../i18n/types';
import styles from './Section.module.css';

interface SectionProps {
  id: SectionId;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.title}>
        {title}
      </h2>
      {children}
    </section>
  );
}
