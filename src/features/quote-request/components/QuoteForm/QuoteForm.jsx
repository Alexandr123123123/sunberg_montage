'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { SITE_CONFIG } from '@/config/site';
import { Button } from '@/components/ui/Button/Button';
import { FormField } from '@/components/ui/FormField/FormField';
import { submitQuoteRequest } from '../../actions';
import { PROJECT_TYPES, quoteRequestSchema } from '../../schema';
import styles from './QuoteForm.module.css';

/**
 * Quote request form.
 */
export function QuoteForm() {
  const t = useTranslations('quote');
  const [status, setStatus] = useState(/** @type {'idle' | 'success' | 'error'} */ ('idle'));
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: { name: '', phone: '', email: '', projectType: '', message: '', website: '' }
  });

  /** @param {'name' | 'phone' | 'email' | 'projectType' | 'message'} name */
  const fieldProps = (name) => ({
    id: `quote-${name}`,
    label: t(`fields.${name}`),
    error: errors[name] && t(`errors.${name}`),
    ...register(name)
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus('idle');

    try {
      const { ok } = await submitQuoteRequest(values);
      setStatus(ok ? 'success' : 'error');
      if (ok) reset();
    } catch {
      setStatus('error');
    }
  });

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <FormField type="text" autoComplete="name" {...fieldProps('name')} />
      <FormField type="tel" autoComplete="tel" {...fieldProps('phone')} />
      <FormField type="email" autoComplete="email" className={styles.wide} {...fieldProps('email')} />
      <FormField as="select" className={styles.wide} {...fieldProps('projectType')}>
        <option value="" disabled>
          {t('fields.projectType')}
        </option>
        {PROJECT_TYPES.map((type) => (
          <option key={type} value={type}>
            {t(`projectTypes.${type}`)}
          </option>
        ))}
      </FormField>
      <FormField as="textarea" rows={5} className={styles.wide} {...fieldProps('message')} />

      <div className="visually-hidden" aria-hidden="true">
        <input type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <Button type="submit" className={styles.wide} disabled={isSubmitting}>
        {isSubmitting ? t('submitting') : t('submit')}
      </Button>

      <div className={styles.wide} aria-live="polite">
        {status === 'success' && <p className={styles.success}>{t('success')}</p>}
        {status === 'error' && (
          <p className={styles.error}>
            {t('error')} <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phone}</a>
          </p>
        )}
      </div>
    </form>
  );
}
