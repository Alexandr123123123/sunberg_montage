import styles from './FormField.module.css';

/**
 * Labelled form control with an error message. The label is visually hidden:
 * the placeholder (or first option) shows the same text.
 * Extra props are passed to the control itself.
 * @param {{
 *   as?: 'input' | 'select' | 'textarea',
 *   id: string,
 *   label: string,
 *   error?: string,
 *   className?: string,
 *   children?: import('react').ReactNode,
 *   [key: string]: any
 * }} props
 */
export function FormField({ as = 'input', id, label, error, className = '', children, ...controlProps }) {
  const Control = /** @type {any} */ (as);
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <Control
        id={id}
        className={`${styles.control} ${styles[as]} ${error ? styles.hasError : ''}`.trim()}
        placeholder={as === 'select' ? undefined : label}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...controlProps}
      >
        {children}
      </Control>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
