import { useTranslations } from 'next-intl';
import { Container } from '@/components/ui/Container/Container';
import styles from './StatsBar.module.css';

/**
 * Key metrics bar displayed below the hero section.
 * On desktop the hero's green panel overlaps its right side.
 */
export function StatsBar() {
  const t = useTranslations('home');

  const stats = [
    {
      value: t('stats.installationsValue'),
      label: t('stats.installationsLabel')
    },
    {
      value: t('stats.experienceValue'),
      label: t('stats.experienceLabel')
    },
    {
      value: t('stats.satisfactionValue'),
      label: t('stats.satisfactionLabel')
    }
  ];

  return (
    <section className={styles.section}>
      <Container>
        <dl className={styles.stats}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.statItem}>
              <dt className={styles.statLabel}>{stat.label}</dt>
              <dd className={styles.statValue}>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
