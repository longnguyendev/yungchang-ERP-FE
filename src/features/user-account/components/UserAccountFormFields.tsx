import { useFormContext, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useBoolean } from "usehooks-ts";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import type { CreateUserAccountFormValues } from "../schemas/createUserAccount.schema";

function UserAccountFormFields({ isEdit = false }: { isEdit?: boolean }) {
  const { t } = useTranslation();
  const { value: showPassword, toggle: toggleShowPassword } = useBoolean(false);

  const {
    register,
    setValue,
    control,
    formState: { errors },
  } = useFormContext<CreateUserAccountFormValues>();

  const isActive = useWatch({ control, name: "isActive" });

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="employeeId">{t("fields.employeeId")}</Label>
        <Input
          id="employeeId"
          placeholder={t("admin.addUserAccount.employeeIdPlaceholder")}
          disabled={isEdit}
          {...register("employeeId")}
        />
        {isEdit && (
          <p className="text-xs text-muted-foreground">
            {t("common.cannotChange")}
          </p>
        )}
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
        {isEdit && !errors.password && (
          <p className="text-xs text-muted-foreground">
            {t("admin.addUserAccount.passwordEditHint")}
          </p>
        )}
        {errors.password && (
          <p className="text-sm text-destructive">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Switch
          id="isActive"
          checked={isActive ?? false}
          onCheckedChange={(checked) => setValue("isActive", checked)}
        />
        <Label htmlFor="isActive" className="cursor-pointer">
          {t("admin.addEmployee.isActive")}
        </Label>
      </div>
    </>
  );
}

export { UserAccountFormFields };
