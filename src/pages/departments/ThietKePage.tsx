import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ThietKePage() {
  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('departments.thietKe.title')}</CardTitle>
        <CardDescription>{t('departments.comingSoon.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          {t('departments.comingSoon.bodyText', { department: t('departments.thietKe.title') })}
        </p>
      </CardContent>
    </Card>
  );
}
