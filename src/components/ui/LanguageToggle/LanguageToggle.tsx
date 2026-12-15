import { useTranslation } from '../../../i18n/useTranslation';
import styles from './LanguageToggle.module.css';

export function LanguageToggle() {
  const { t, toggleLanguage } = useTranslation();

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleLanguage}
      aria-label={t.languageToggle.ariaLabel}
    >
      <span aria-hidden="true" className={styles.icon}>
        ⇄
      </span>
      {t.languageToggle.label}
    </button>
  );
}
