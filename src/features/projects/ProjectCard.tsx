import { Icon } from '../../components/ui/Icon/Icon';
import { TagList } from '../../components/ui/Tag/Tag';
import type { ProjectMeta } from '../../data/profile';
import type { ProjectEntry } from '../../i18n/types';
import styles from './Projects.module.css';

interface ProjectCardProps {
  project: ProjectEntry;
  meta: ProjectMeta;
  linkLabel: string;
}

export function ProjectCard({ project, meta, linkLabel }: ProjectCardProps) {
  return (
    <li className={styles.card}>
      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.description}>{project.description}</p>
      <TagList labels={meta.tech} />
      {meta.url && (
        <a href={meta.url} className={styles.link} target="_blank" rel="noopener noreferrer">
          {linkLabel}
          <Icon name="external" size={16} />
        </a>
      )}
    </li>
  );
}
