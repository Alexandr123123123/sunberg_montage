import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Container } from '@/components/ui/Container/Container';
import styles from './ServicesGrid.module.css';

const SERVICES = [
  {
    key: 'inspection',
    href: '/services#inspection',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    )
  },
  {
    key: 'panel',
    href: '/services#panel',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M8 6h8M8 10h8M8 14h2M14 14h2M10 18h4" />
      </svg>
    )
  },
  {
    key: 'lighting',
    href: '/services#lighting',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6M10 22h4M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
      </svg>
    )
  },
  {
    key: 'evCharging',
    href: '/services#ev-charging',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="3" width="10" height="18" rx="2" />
        <path d="M8 7h4v4H8zM15 11h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
      </svg>
    )
  },
  {
    key: 'cabling',
    href: '/services#cabling',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
      </svg>
    )
  },
  {
    key: 'domotics',
    href: '/services#domotics',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z" />
        <path d="M9 21V13h6v8" />
      </svg>
    )
  }
];

/**
 * Services overview grid section.
 */
export function ServicesGrid() {
  const t = useTranslations('servicesSection');
  const locale = useLocale();

  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.header}>
          <span className={styles.eyebrow}>{t('eyebrow')}</span>
          <h2 className={styles.title}>{t('title')}</h2>
        </div>

        <div className={styles.grid}>
          {SERVICES.map((service) => (
            <Link
              key={service.key}
              href={`/${locale}${service.href}`}
              className={styles.card}
            >
              <span className={styles.icon} aria-hidden="true">
                {service.icon}
              </span>
              <span className={styles.cardFooter}>
                <span className={styles.cardTitle}>{t(`items.${service.key}`)}</span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
