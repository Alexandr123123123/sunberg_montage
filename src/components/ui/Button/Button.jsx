import Link from 'next/link';
import styles from './Button.module.css';

/**
 * Reusable button component (supports link or native button).
 * @param {{
 *   children: import('react').ReactNode,
 *   href?: string,
 *   variant?: 'primary' | 'outline',
 *   type?: 'button' | 'submit' | 'reset',
 *   className?: string,
 *   onClick?: () => void,
 *   disabled?: boolean
 * }} props
 */
export function Button({
  children,
  href,
  variant = 'primary',
  type = 'button',
  className = '',
  onClick,
  disabled = false
}) {
  const classes = `${styles.button} ${styles[variant]} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
