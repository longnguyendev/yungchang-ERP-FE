import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { useMemo } from "react";
import { useBoolean } from "usehooks-ts";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  createLoginSchema,
  type LoginFormValues,
} from "./schemas/login.schema";
import { useAuth, useLoginMutation } from "@/hooks";
import { translateError } from "@/helpers/translate-error";

export default function LoginPage() {
  const { t } = useTranslation();
  const { signIn, isAuth, user } = useAuth();
  const { value: showPassword, toggle: toggleShowPassword } = useBoolean(false);

  const schema = useMemo(() => createLoginSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(schema),
  });

  const { mutate, isPending } = useLoginMutation({
    onSuccess: (data) => {
      signIn(data.signIn.accessToken);
      toast.success(t("auth.login.successToast"));
    },
    onError: (error) => {
      const { i18nKey, params } = translateError(error);
      toast.error(t(i18nKey, params));
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    mutate({
      signInInput: {
        username: values.username,
        password: values.password,
      },
    });
  };

  // If already authenticated and verified, redirect to dashboard
  if (isAuth && user?.isActive) return <Navigate to="/" replace />;

  return (
    <Card className="border-none shadow-none">
      <CardHeader className="px-0 text-center">
        <CardTitle className="text-2xl">{t("auth.login.title")}</CardTitle>
        <CardDescription>{t("auth.login.description")}</CardDescription>
      </CardHeader>
      <CardContent className="px-0">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">{t("fields.username")}</Label>
            <Input
              id="username"
              placeholder={t("auth.login.usernamePlaceholder")}
              autoFocus
              {...register("username")}
            />
            {errors.username && (
              <p className="text-sm text-destructive">
                {errors.username.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">{t("fields.password")}</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder={t("auth.login.passwordPlaceholder")}
                {...register("password")}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3"
                onClick={toggleShowPassword}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
                <span className="sr-only">
                  {showPassword
                    ? t("srOnly.hidePassword")
                    : t("srOnly.showPassword")}
                </span>
              </Button>
            </div>
            {errors.password && (
              <p className="text-sm text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? t("auth.login.submitting") : t("auth.login.submit")}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
