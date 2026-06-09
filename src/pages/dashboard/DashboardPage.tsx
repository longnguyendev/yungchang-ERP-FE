import { Users, UserCog, Building2, Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks';

export default function DashboardPage() {
  const { t } = useTranslation();
  const { user } = useAuth();

  const statsCards = [
    {
      title: t('dashboard.stats.employees.title'),
      value: t('dashboard.stats.employees.value'),
      icon: Users,
      description: t('dashboard.stats.employees.description'),
    },
    {
      title: t('dashboard.stats.accounts.title'),
      value: t('dashboard.stats.accounts.value'),
      icon: UserCog,
      description: t('dashboard.stats.accounts.description'),
    },
    {
      title: t('dashboard.stats.departments.title'),
      value: t('dashboard.stats.departments.value'),
      icon: Building2,
      description: t('dashboard.stats.departments.description'),
    },
    {
      title: t('dashboard.stats.activity.title'),
      value: t('dashboard.stats.activity.value'),
      icon: Activity,
      description: t('dashboard.stats.activity.description'),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {t('dashboard.greeting', {
            lastName: user?.employee?.lastName,
            firstName: user?.employee?.firstName,
          })}
        </h1>
        <p className="mt-1 text-muted-foreground">
          {t('dashboard.subtitle')}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
