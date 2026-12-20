'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { SITE_CONFIG } from '@/config/site';
import { Container } from '@/components/ui/Container/Container';
import { Button } from '@/components/ui/Button/Button';
import { Navigation } from '@/components/layout/Navigation/Navigation';
import { MobileMenu } from '@/components/layout/MobileMenu/MobileMenu';
import { assetPath } from '@/lib/utils/assetPath';
import styles from './Header.module.css';

/**
 * Site header with logo, navigation, phone, and CTA.
 * @param {{ locale: string }} props
 */
export function Header({ locale }) {
  const t = useTranslations('header');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // While the menu is open: lock page scroll, close on Escape or when the desktop layout takes over.
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const desktop = window.matchMedia('(min-width: 1024px)');
    const close = () => setIsMenuOpen(false);
    /** @param {KeyboardEvent} event */
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', close);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', close);
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`${styles.header} ${isScrolled || isMenuOpen ? styles.isScrolled : ''}`.trim()}
      onBlur={(event) => {
        // Keyboard focus moved to the page behind the menu.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setIsMenuOpen(false);
        }
      }}
    >
      <Container>
        <div className={styles.inner}>
          <Link
            href={`/${locale}`}
            className={styles.logo}
            aria-label={SITE_CONFIG.name}
            onClick={() => setIsMenuOpen(false)}
          >
            <span className={styles.logoMark} aria-hidden="true">
              <Image
                src={assetPath('/images/logo-mark.png')}
                alt=""
                width={36}
                height={36}
                priority
              />
            </span>
            <span className={styles.logoText}>
              <span className={styles.logoName}>SΛNBERG</span>
              <span className={styles.logoTagline}>{SITE_CONFIG.tagline}</span>
            </span>
          </Link>

          <Navigation locale={locale} />

          <div className={styles.actions}>
            <a href={SITE_CONFIG.phoneHref} className={styles.phone} aria-label={SITE_CONFIG.phone}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span className={styles.phoneNumber}>{SITE_CONFIG.phone}</span>
            </a>

            <Button href={`/${locale}/#contact`} variant="primary" className={styles.cta}>
              {t('cta')}
            </Button>

            <MobileMenu
              locale={locale}
              isOpen={isMenuOpen}
              onToggle={() => setIsMenuOpen((open) => !open)}
              onClose={() => setIsMenuOpen(false)}
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
