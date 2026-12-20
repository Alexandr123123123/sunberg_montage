import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { NAV_ITEMS } from '@/config/navigation';
import styles from './Navigation.module.css';

/**
 * Primary site navigation.
 * @param {{ locale: string }} props
 */
export function Navigation({ locale }) {
  const t = useTranslations('nav');

  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <ul className={styles.list}>
        {NAV_ITEMS.map((item) => (
          <li key={item.key}>
            <Link href={`/${locale}${item.href}`} className={styles.link}>
              {t(item.key)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
