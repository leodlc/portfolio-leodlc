import { Section } from '../../components/ui/Section/Section';
import { TagList } from '../../components/ui/Tag/Tag';
import { useTranslation } from '../../i18n/useTranslation';
import styles from './Education.module.css';

export function Education() {
  const { t } = useTranslation();
  const { education } = t;

  return (
    <Section id="education" title={education.title}>
      <div className={styles.layout}>
        <article className={styles.card}>
          <h3 className={styles.degree}>{education.degree}</h3>
          <p className={styles.institution}>{education.institution}</p>
          <p className={styles.meta}>
            {education.location} · {education.date}
          </p>
        </article>

        <div className={styles.extras}>
          <div>
            <h3 className={styles.extraTitle}>{education.languagesTitle}</h3>
            <TagList labels={education.languages} />
          </div>
          <div>
            <h3 className={styles.extraTitle}>{education.softSkillsTitle}</h3>
            <TagList labels={education.softSkills} />
          </div>
        </div>
      </div>
    </Section>
  );
}
