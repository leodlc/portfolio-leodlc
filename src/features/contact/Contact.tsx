import { ButtonLink } from '../../components/ui/ButtonLink/ButtonLink';
import { Section } from '../../components/ui/Section/Section';
import { profile } from '../../data/profile';
import { useTranslation } from '../../i18n/useTranslation';
import styles from './Contact.module.css';

export function Contact() {
  const { t } = useTranslation();

  return (
    <Section id="contact" title={t.contact.title}>
      <div className={styles.panel}>
        <p className={styles.body}>{t.contact.body}</p>
        <div className={styles.actions}>
          <ButtonLink href={`mailto:${profile.email}`} icon="mail">
            {t.contact.emailCta}
          </ButtonLink>
          <ButtonLink href={profile.links.linkedin} variant="secondary" icon="linkedin">
            LinkedIn
          </ButtonLink>
          <ButtonLink href={profile.links.github} variant="secondary" icon="github">
            GitHub
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
