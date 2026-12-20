import { useTranslations } from 'next-intl';
import { Container } from '@/components/ui/Container/Container';
import styles from './Faq.module.css';

const FAQ_KEYS = ['panelCost', 'arei', 'saleInspection', 'outage', 'certificate'];

/**
 * Frequently asked questions accordion (native details/summary, no JS needed).
 */
export function Faq() {
  const t = useTranslations('faq');

  return (
    <section id="faq" className={styles.section}>
      <Container>
        <h2 className={styles.title}>{t('title')}</h2>

        <div className={styles.list}>
          {FAQ_KEYS.map((key) => (
            <details key={key} name="faq" className={styles.item}>
              <summary className={styles.question}>
                <span>{t(`items.${key}.question`)}</span>
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <p className={styles.answer}>{t(`items.${key}.answer`)}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
