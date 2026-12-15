import profilePhoto from '../../assets/profile.jpg';
import { ButtonLink } from '../../components/ui/ButtonLink/ButtonLink';
import { profile } from '../../data/profile';
import { useTranslation } from '../../i18n/useTranslation';
import styles from './Hero.module.css';

export function Hero() {
  const { t } = useTranslation();

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.greeting}>{t.hero.greeting}</p>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.role}>{t.hero.role}</p>
        <p className={styles.summary}>{t.hero.summary}</p>

        <div className={styles.actions}>
          <ButtonLink href="#contact">{t.hero.primaryCta}</ButtonLink>
          <ButtonLink href="#experience" variant="secondary">
            {t.hero.secondaryCta}
          </ButtonLink>
          <ButtonLink href={profile.links.github} variant="icon" icon="github" ariaLabel="GitHub" />
          <ButtonLink href={profile.links.linkedin} variant="icon" icon="linkedin" ariaLabel="LinkedIn" />
        </div>
      </div>

      <div className={styles.photoFrame}>
        <img
          src={profilePhoto}
          alt={t.hero.photoAlt}
          className={styles.photo}
          width={400}
          height={400}
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
