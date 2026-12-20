import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/sections/Hero/Hero';
import { StatsBar } from '@/components/sections/StatsBar/StatsBar';
import { ServicesGrid } from '@/components/sections/ServicesGrid/ServicesGrid';
import { AboutBanner } from '@/components/sections/AboutBanner/AboutBanner';
import { Faq } from '@/components/sections/Faq/Faq';
import { Certificates } from '@/components/sections/Certificates/Certificates';
import { Contact } from '@/components/sections/Contact/Contact';
import styles from './page.module.css';

/**
 * @param {{ params: Promise<{ locale: string }> }} props
 */
export default function HomePage({ params }) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return (
    <main>
      <div className={styles.firstScreen}>
        <Hero />
        <StatsBar />
      </div>
      <ServicesGrid />
      <AboutBanner />
      <Faq />
      <Certificates />
      <Contact />
    </main>
  );
}
