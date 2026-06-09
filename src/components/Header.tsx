import { LogOut, Menu } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { useAuth, useLogoutMutation } from '@/hooks';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from '@/i18n/components/LanguageSwitcher';

interface HeaderProps {
  onOpenSidebar: () => void;
}

export function Header({ onOpenSidebar }: HeaderProps) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { signOut, user } = useAuth();

  const { mutate: logout, isPending } = useLogoutMutation({
    onSuccess: () => {
      queryClient.clear();
      signOut();
      toast.success(t('header.logoutSuccessToast'));
    },
    onError: () => {
      // Force logout even if the mutation fails
      queryClient.clear();
      signOut();
    },
  });

  const handleLogout = () => {
    logout({});
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-4 lg:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onOpenSidebar}
      >
        <Menu className="h-5 w-5" />
        <span className="sr-only">{t('header.toggleSidebar')}</span>
      </Button>

      <div className="flex-1" />

      <LanguageSwitcher />

      {user && (
        <div className="flex items-center gap-3">
          <div className="hidden text-sm sm:block">
            <p className="font-medium leading-none">
              {user.employee?.lastName} {user.employee?.firstName}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {user.username}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            disabled={isPending}
          >
            <LogOut className="mr-2 h-4 w-4" />
            {t('header.logout')}
          </Button>
        </div>
      )}
    </header>
  );
}
