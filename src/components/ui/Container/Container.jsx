import styles from './Container.module.css';

/**
 * Centered layout container.
 * @param {{ children: import('react').ReactNode, className?: string }} props
 */
export function Container({ children, className = '' }) {
  return (
    <div className={`${styles.container} ${className}`.trim()}>
      {children}
    </div>
  );
}
