import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function KeToanPage() {
  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('departments.keToan.title')}</CardTitle>
        <CardDescription>{t('departments.comingSoon.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          {t('departments.comingSoon.bodyText', { department: t('departments.keToan.title') })}
        </p>
      </CardContent>
    </Card>
  );
}
