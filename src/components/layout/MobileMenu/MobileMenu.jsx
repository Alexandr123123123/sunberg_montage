import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { NAV_ITEMS } from '@/config/navigation';
import { SITE_CONFIG } from '@/config/site';
import { Button } from '@/components/ui/Button/Button';
import { Icon } from '@/components/ui/Icon/Icon';
import styles from './MobileMenu.module.css';

/**
 * Menu button and full-screen navigation panel for small screens.
 * @param {{ locale: string, isOpen: boolean, onToggle: () => void, onClose: () => void }} props
 */
export function MobileMenu({ locale, isOpen, onToggle, onClose }) {
  const t = useTranslations('header');
  const tNav = useTranslations('nav');

  return (
    <div className={styles.root}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? t('closeMenu') : t('openMenu')}
        onClick={onToggle}
      >
        <Icon name={isOpen ? 'close' : 'menu'} size={26} />
      </button>

      <div id="mobile-menu" className={styles.panel} hidden={!isOpen}>
        <nav aria-label={t('openMenu')}>
          <ul className={styles.list}>
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link href={`/${locale}${item.href}`} className={styles.link} onClick={onClose}>
                  {tNav(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a href={SITE_CONFIG.phoneHref} className={styles.phone}>
            <Icon name="phone" />
            {SITE_CONFIG.phone}
          </a>
          <Button href={`/${locale}/#contact`} className={styles.cta} onClick={onClose}>
            {t('cta')}
          </Button>
        </div>
      </div>
    </div>
  );
}
