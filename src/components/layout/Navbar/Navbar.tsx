import { profile } from '../../../data/profile';
import type { SectionId } from '../../../i18n/types';
import { useTranslation } from '../../../i18n/useTranslation';
import { LanguageToggle } from '../../ui/LanguageToggle/LanguageToggle';
import styles from './Navbar.module.css';

const NAV_SECTIONS: readonly SectionId[] = [
  'about',
  'experience',
  'projects',
  'skills',
  'education',
  'contact',
];

export function Navbar() {
  const { t } = useTranslation();

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label={t.nav.ariaLabel}>
        <a href="#top" className={styles.brand} aria-label={profile.name}>
          {profile.initials}
        </a>
        <ul className={styles.links}>
          {NAV_SECTIONS.map((section) => (
            <li key={section}>
              <a href={`#${section}`} className={styles.link}>
                {t.nav[section]}
              </a>
            </li>
          ))}
        </ul>
        <LanguageToggle />
      </nav>
    </header>
  );
}
