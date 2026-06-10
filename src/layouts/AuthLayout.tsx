import { Building2 } from "lucide-react";
import { Navigate, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { Card, CardContent } from "@/components/ui/card";
import { LanguageSwitcher } from "@/i18n/components/LanguageSwitcher";
import { useAuth } from "@/hooks";

export function AuthLayout() {
  const { t } = useTranslation();
  const { isAuth, user } = useAuth();

  if (isAuth && user?.isActive) return <Navigate to="/" replace />;

  return (
    <div className="flex min-h-screen relative">
      {/* Language switcher — top-right corner */}
      <div className="absolute top-4 right-4 z-10">
        <LanguageSwitcher />
      </div>

      {/* Left decorative panel */}
      <div className="hidden bg-muted lg:flex lg:w-1/2 xl:w-7/12">
        <div className="flex w-full items-center justify-center p-12">
          <div className="max-w-md text-center">
            <Building2 className="mx-auto h-24 w-24 text-muted-foreground/30" />
            <h1 className="mt-6 text-3xl font-bold tracking-tight">
              {t("common.appName")}
            </h1>
            <p className="mt-3 text-muted-foreground">
              {t("auth.layout.description")}
            </p>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex w-full items-center justify-center px-4 lg:w-1/2 xl:w-5/12">
        <Card className="w-full max-w-md border-none shadow-none">
          <CardContent className="p-0">
            <div className="mb-8 flex flex-col items-center gap-2 lg:hidden">
              <Building2 className="h-12 w-12 text-muted-foreground" />
              <span className="text-xl font-semibold">
                {t("common.appName")}
              </span>
            </div>
            <Outlet />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
