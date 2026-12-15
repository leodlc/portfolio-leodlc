import { Section } from '../../components/ui/Section/Section';
import { TagList } from '../../components/ui/Tag/Tag';
import { skillGroups } from '../../data/profile';
import type { SkillGroupId } from '../../i18n/types';
import { useTranslation } from '../../i18n/useTranslation';
import styles from './Skills.module.css';

const GROUP_ORDER: readonly SkillGroupId[] = [
  'python',
  'java',
  'cloud',
  'databases',
  'dotnet',
  'tools',
  'other',
];

export function Skills() {
  const { t } = useTranslation();

  return (
    <Section id="skills" title={t.skills.title}>
      <ul className={styles.grid}>
        {GROUP_ORDER.map((groupId) => (
          <li key={groupId} className={styles.group}>
            <h3 className={styles.groupTitle}>{t.skills.groups[groupId]}</h3>
            <TagList labels={skillGroups[groupId]} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
