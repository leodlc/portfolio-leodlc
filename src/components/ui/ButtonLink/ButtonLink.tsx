import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './ButtonLink.module.css';

type Variant = 'primary' | 'secondary' | 'icon';

interface ButtonLinkProps {
  href: string;
  variant?: Variant;
  icon?: IconName;
  /** Required for the icon-only variant, which has no visible text. */
  ariaLabel?: string;
  children?: ReactNode;
}

function isExternal(href: string): boolean {
  return href.startsWith('http');
}

export function ButtonLink({ href, variant = 'primary', icon, ariaLabel, children }: ButtonLinkProps) {
  const externalProps = isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <a
      href={href}
      className={`${styles.button} ${styles[variant]}`}
      aria-label={ariaLabel}
      {...externalProps}
    >
      {icon && <Icon name={icon} size={18} />}
      {children}
    </a>
  );
}
