import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { buttonVariants } from '@/components/ui/button.variants';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-8xl font-bold text-muted-foreground/30">404</h1>
      <h2 className="mt-4 text-2xl font-semibold">{t('notFound.title')}</h2>
      <p className="mt-2 text-muted-foreground">
        {t('notFound.description')}
      </p>
      <Link
        to="/"
        className={buttonVariants({ variant: 'default', size: 'default', className: 'mt-6' })}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        {t('notFound.backToDashboard')}
      </Link>
    </div>
  );
}
