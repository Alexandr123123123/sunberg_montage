import { useTranslations } from 'next-intl';
import { Container } from '@/components/ui/Container/Container';
import { Icon } from '@/components/ui/Icon/Icon';
import styles from './Certificates.module.css';

const CERTIFICATES = /** @type {const} */ ([
  { key: 'arei', icon: 'clipboardCheck' },
  { key: 'inspectionBody', icon: 'shieldCheck' },
  { key: 'warranty', icon: 'shieldCheck' }
]);

/**
 * Row of cards with certificates and guarantees.
 */
export function Certificates() {
  const t = useTranslations('certificatesSection');

  return (
    <section id="certificates" className={styles.section}>
      <Container>
        <h2 className={styles.title}>{t('title')}</h2>
        <ul className={styles.grid}>
          {CERTIFICATES.map(({ key, icon }) => (
            <li key={key} className={styles.card}>
              <span className={styles.icon}>
                <Icon name={icon} size={40} />
              </span>
              <h3 className={styles.cardTitle}>{t(`items.${key}`)}</h3>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
