import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Palette } from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function MauPage() {
  const { t } = useTranslation();

  const subFeatures = [
    {
      title: t('nav.departments.productVariant'),
      description: t('admin.productVariant.description'),
      path: '/departments/mau/product-variant',
      icon: Palette,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {t('departments.mau.title')}
        </h1>
        <p className="text-sm text-muted-foreground">
          {t('departments.comingSoon.description')}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {subFeatures.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link key={feature.path} to={feature.path}>
              <Card className="h-full transition-colors hover:bg-muted/50">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-base">{feature.title}</CardTitle>
                  </div>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
