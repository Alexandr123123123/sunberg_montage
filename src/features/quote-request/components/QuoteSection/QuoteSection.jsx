import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { SITE_CONFIG } from '@/config/site';
import { Container } from '@/components/ui/Container/Container';
import { Icon } from '@/components/ui/Icon/Icon';
import { QuoteForm } from '../QuoteForm/QuoteForm';
import styles from './QuoteSection.module.css';

/**
 * Contact section: photo, company details and the quote request form.
 */
export function QuoteSection() {
  const t = useTranslations('quote');

  return (
    <section id="contact" className={styles.section}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.media}>
            <Image
              src="/images/hero-electrician.jpg"
              alt={t('imageAlt')}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={styles.image}
            />
          </div>

          <address className={styles.details}>
            <div className={styles.detail}>
              <Icon name="phone" />
              <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phone}</a>
            </div>
            <div className={styles.detail}>
              <Icon name="mail" />
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            </div>
            <div className={styles.detail}>
              <Icon name="pin" />
              <strong>{t('addressLabel')}</strong>
              <span>{SITE_CONFIG.address.street}</span>
              <span>{SITE_CONFIG.address.city}</span>
            </div>
            <div className={styles.detail}>
              <Icon name="clock" />
              <strong>{t('hoursLabel')}</strong>
              <span>{t('hours')}</span>
            </div>
          </address>

          <div>
            <h2 className={styles.title}>{t('title')}</h2>
            <p className={styles.subtitle}>{t('subtitle')}</p>
            <QuoteForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
