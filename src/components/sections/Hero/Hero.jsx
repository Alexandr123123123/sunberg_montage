import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { SITE_CONFIG } from '@/config/site';
import { Container } from '@/components/ui/Container/Container';
import { Button } from '@/components/ui/Button/Button';
import { assetPath } from '@/lib/utils/assetPath';
import styles from './Hero.module.css';

/**
 * Home page hero section with value proposition, stats, and electrician visual.
 */
export function Hero() {
  const t = useTranslations('home');
  const tHeader = useTranslations('header');
  const locale = useLocale();

  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.content}>
          <h1 className={styles.title}>{t('heroTitle')}</h1>
          <p className={styles.subtitle}>{t('heroSubtitle')}</p>
          <Button href={`/${locale}/#contact`} className={styles.cta}>
            {tHeader('cta')}
          </Button>
        </div>
      </Container>

      <div className={styles.heroBg} aria-hidden="true">
        <div className={styles.heroLogo}>
          <Image
            src={assetPath('/images/hero-logo-mark.png')}
            alt=""
            width={128}
            height={128}
            className={styles.heroLogoMark}
          />
          <span className={styles.heroLogoText}>
            <span className={styles.heroLogoName}>{SITE_CONFIG.name}</span>
            <span className={styles.heroLogoTagline}>{SITE_CONFIG.tagline}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
