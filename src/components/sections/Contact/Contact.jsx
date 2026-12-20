import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { SITE_CONFIG } from '@/config/site';
import { Container } from '@/components/ui/Container/Container';
import { CopyButton } from '@/components/ui/CopyButton/CopyButton';
import { Icon } from '@/components/ui/Icon/Icon';
import { assetPath } from '@/lib/utils/assetPath';
import styles from './Contact.module.css';

/**
 * Contact section: photo and one card per contact detail, with a copy icon.
 */
export function Contact() {
  const t = useTranslations('contactSection');
  const { phone, phoneHref, email, address } = SITE_CONFIG;

  const cards = [
    { key: 'phone', icon: /** @type {const} */ ('phone'), lines: [phone], href: phoneHref, copy: phone },
    { key: 'email', icon: /** @type {const} */ ('mail'), lines: [email], href: `mailto:${email}`, copy: email },
    {
      key: 'address',
      icon: /** @type {const} */ ('pin'),
      lines: [address.street, address.city],
      copy: `${address.street}, ${address.city}`
    },
    { key: 'hours', icon: /** @type {const} */ ('clock'), lines: [t('hoursDays'), t('hoursTime')] }
  ];

  return (
    <section id="contact" className={styles.section}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.media}>
            <Image
              src={assetPath('/images/hero-electrician.jpg')}
              alt={t('imageAlt')}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={styles.image}
            />
          </div>

          <div>
            <h2 className={styles.title}>{t('title')}</h2>
            <p className={styles.subtitle}>{t('subtitle')}</p>

            <ul className={styles.cards}>
              {cards.map(({ key, icon, lines, href, copy }) => (
                <li key={key} className={styles.card}>
                  <span className={styles.icon}>
                    <Icon name={icon} size={24} />
                  </span>
                  <div className={styles.body}>
                    <h3 className={styles.label}>{t(`labels.${key}`)}</h3>
                    <p className={styles.value}>
                      {href ? (
                        <a href={href}>{lines[0]}</a>
                      ) : (
                        lines.map((line) => <span key={line}>{line}</span>)
                      )}
                    </p>
                  </div>
                  {copy && <CopyButton value={copy} label={t(`labels.${key}`)} className={styles.copy} />}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
