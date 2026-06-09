import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { useMemo } from "react";
import { useBoolean } from "usehooks-ts";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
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
import { useCreateUserAccountMutation } from "@/generated";

import {
  createUserAccountSchema,
  type CreateUserAccountFormValues,
} from "./schemas/createUserAccount.schema";
import { translateError } from "@/helpers";

export default function AddUserAccountPage() {
  const { t } = useTranslation();
  const { value: showPassword, toggle: toggleShowPassword } = useBoolean(false);

  const schema = useMemo(() => createUserAccountSchema(t), [t]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateUserAccountFormValues>({
    resolver: zodResolver(schema),
  });

  const { mutate, isPending } = useCreateUserAccountMutation({
    onSuccess: () => {
      toast.success(t("admin.addUserAccount.successToast"));
      reset();
    },
    onError: (error) => {
      const { i18nKey, params } = translateError(error);
      toast.error(t(i18nKey, params));
    },
  });

  const onSubmit = (values: CreateUserAccountFormValues) => {
    mutate({
      createUserAccountInput: {
        employeeId: values.employeeId,
        username: values.username,
        email: values.email || null,
        password: values.password,
      },
    });
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>{t("admin.addUserAccount.title")}</CardTitle>
          <CardDescription>
            {t("admin.addUserAccount.description")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="employeeId">{t("fields.employeeId")}</Label>
              <Input
                id="employeeId"
                placeholder={t("admin.addUserAccount.employeeIdPlaceholder")}
                {...register("employeeId")}
              />
              {errors.employeeId && (
                <p className="text-sm text-destructive">
                  {errors.employeeId.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="username">{t("fields.username")}</Label>
              <Input
                id="username"
                placeholder={t("admin.addUserAccount.usernamePlaceholder")}
                {...register("username")}
              />
              {errors.username && (
                <p className="text-sm text-destructive">
                  {errors.username.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                {t("admin.addUserAccount.emailLabel")}
              </Label>
              <Input
                id="email"
                type="email"
                placeholder={t("admin.addUserAccount.emailPlaceholder")}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t("fields.password")}</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder={t("admin.addUserAccount.passwordPlaceholder")}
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

            <Button type="submit" disabled={isPending}>
              {isPending
                ? t("admin.addUserAccount.submitting")
                : t("admin.addUserAccount.submit")}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
