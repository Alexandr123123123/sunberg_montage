import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { LEGAL_ITEMS, NAV_ITEMS } from '@/config/navigation';
import { SITE_CONFIG } from '@/config/site';
import { Container } from '@/components/ui/Container/Container';
import { Icon } from '@/components/ui/Icon/Icon';
import { assetPath } from '@/lib/utils/assetPath';
import styles from './Footer.module.css';

/**
 * Site footer with logo, navigation, contact details, socials and legal links.
 * @param {{ locale: string }} props
 */
export function Footer({ locale }) {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.main}>
          <Link href={`/${locale}`} className={styles.logo} aria-label={SITE_CONFIG.name}>
            <Image
              src={assetPath('/images/hero-logo-mark.png')}
              alt=""
              width={56}
              height={56}
              className={styles.logoMark}
            />
            <span className={styles.logoName}>SΛNBERG</span>
            <span className={styles.logoTagline}>{SITE_CONFIG.tagline}</span>
          </Link>

          <div className={styles.center}>
            <nav aria-label={t('navLabel')}>
              <ul className={styles.links}>
                {NAV_ITEMS.map((item) => (
                  <li key={item.key}>
                    <Link href={`/${locale}${item.href}`} className={styles.link}>
                      {tNav(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={styles.contacts}>
              <a href={SITE_CONFIG.phoneHref} className={styles.contact}>
                <Icon name="phone" size={18} />
                {SITE_CONFIG.phone}
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} className={styles.contact}>
                <Icon name="mail" size={18} />
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          <ul className={styles.socials}>
            {SITE_CONFIG.socials.map(({ name, label, href }) => (
              <li key={name}>
                {href ? (
                  <a
                    href={href}
                    className={styles.social}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name={name} />
                  </a>
                ) : (
                  <span className={styles.social}>
                    <Icon name={name} />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.bottom}>
          <p>{t('copyright', { year: String(new Date().getFullYear()) })}</p>
          <ul className={styles.legal}>
            {LEGAL_ITEMS.map((item) => (
              <li key={item.key}>
                <Link href={`/${locale}${item.href}`} className={styles.link}>
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
