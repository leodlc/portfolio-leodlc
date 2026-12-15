import { Section } from '../../components/ui/Section/Section';
import { projectMeta } from '../../data/profile';
import { useTranslation } from '../../i18n/useTranslation';
import { ProjectCard } from './ProjectCard';
import styles from './Projects.module.css';

export function Projects() {
  const { t } = useTranslation();

  return (
    <Section id="projects" title={t.projects.title}>
      <ul className={styles.grid}>
        {t.projects.items.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            meta={projectMeta[project.id]}
            linkLabel={t.projects.linkLabel}
          />
        ))}
      </ul>
    </Section>
  );
}
