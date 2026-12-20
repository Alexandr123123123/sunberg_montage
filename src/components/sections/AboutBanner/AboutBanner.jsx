import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { assetPath } from '@/lib/utils/assetPath';
import styles from './AboutBanner.module.css';

/**
 * Low band between the services and the FAQ. The beige background of the
 * services comes down on the left and carries the photo, the light background
 * of the FAQ comes up on the right and carries a short company text.
 */
export function AboutBanner() {
  const t = useTranslations('aboutBanner');

  return (
    <section className={styles.section}>
      <div className={styles.media}>
        <div className={styles.backdrop} aria-hidden="true" />
        <div className={styles.photo}>
          <div className={styles.photoSlant}>
            <Image
              src={assetPath('/images/hero-electrician.jpg')}
              alt={t('imageAlt')}
              fill
              sizes="60vw"
              className={styles.image}
            />
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <h2 className={styles.title}>{t('title')}</h2>
        <p className={styles.text}>{t('text')}</p>
      </div>
    </section>
  );
}
