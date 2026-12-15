import styles from './Tag.module.css';

interface TagProps {
  label: string;
}

export function Tag({ label }: TagProps) {
  return <li className={styles.tag}>{label}</li>;
}

interface TagListProps {
  labels: readonly string[];
  ariaLabel?: string;
}

export function TagList({ labels, ariaLabel }: TagListProps) {
  return (
    <ul className={styles.list} aria-label={ariaLabel}>
      {labels.map((label) => (
        <Tag key={label} label={label} />
      ))}
    </ul>
  );
}
