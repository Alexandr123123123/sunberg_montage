import { useTranslations } from 'next-intl';
import { Container } from '@/components/ui/Container/Container';

export default function NotFoundPage() {
  const t = useTranslations('notFound');

  return (
    <Container>
      <main>
        <h1>{t('title')}</h1>
        <p>{t('description')}</p>
      </main>
    </Container>
  );
}
