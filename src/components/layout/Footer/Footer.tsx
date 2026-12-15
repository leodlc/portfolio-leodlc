import { profile } from '../../../data/profile';
import { useTranslation } from '../../../i18n/useTranslation';
import styles from './Footer.module.css';

// Computed once at load: keeps render pure and is accurate for any real visit.
const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <p>
        © {CURRENT_YEAR} {profile.name}. {t.footer.builtWith}
      </p>
    </footer>
  );
}
