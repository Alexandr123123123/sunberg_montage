'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Icon } from '@/components/ui/Icon/Icon';
import styles from './CopyButton.module.css';

const FEEDBACK_MS = 2000;

const STATUS_ICONS = /** @type {const} */ ({ idle: 'copy', copied: 'check', failed: 'close' });

/**
 * Copies text; falls back to the legacy command where the Clipboard API is
 * missing (pages opened over plain http).
 * @param {string} text
 */
async function copyText(text) {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.style.position = 'fixed';
  field.style.opacity = '0';
  const focused = document.activeElement;
  document.body.append(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
  if (!copied) throw new Error('Copy failed');
}

/**
 * Small icon button that copies a value and briefly confirms it.
 * @param {{ value: string, label: string, className?: string }} props
 *   `label` names the value for screen readers, e.g. "E-mail".
 */
export function CopyButton({ value, label, className = '' }) {
  const t = useTranslations('copyButton');
  const [status, setStatus] = useState(/** @type {'idle' | 'copied' | 'failed'} */ ('idle'));

  useEffect(() => {
    if (status === 'idle') return undefined;
    const timer = setTimeout(() => setStatus('idle'), FEEDBACK_MS);
    return () => clearTimeout(timer);
  }, [status]);

  async function handleClick() {
    try {
      await copyText(value);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <>
      <button
        type="button"
        className={`${styles.button} ${styles[status] ?? ''} ${className}`.trim()}
        onClick={handleClick}
        aria-label={`${t('idle')}: ${label}`}
        title={t(status)}
      >
        <Icon name={STATUS_ICONS[status]} size={18} />
      </button>
      <span role="status" className="visually-hidden">
        {status === 'idle' ? '' : `${label}: ${t(status)}`}
      </span>
    </>
  );
}
