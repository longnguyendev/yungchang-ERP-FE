import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import type { CreateEmployeeGroupFormValues } from "../schemas/createEmployeeGroup.schema";

function EmployeeGroupFormFields({ isEdit = false }: { isEdit?: boolean }) {
  const { t } = useTranslation();

  const {
    register,
    formState: { errors },
  } = useFormContext<CreateEmployeeGroupFormValues>();

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="code">{t("fields.employeeGroupCode")}</Label>
        <Input
          id="code"
          placeholder={t("admin.addEmployeeGroup.codePlaceholder")}
          autoFocus={!isEdit}
          disabled={isEdit}
          {...register("code")}
        />
        {isEdit && (
          <p className="text-xs text-muted-foreground">
            {t("common.cannotChange")}
          </p>
        )}
        {errors.code && (
          <p className="text-sm text-destructive">{errors.code.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">{t("fields.employeeGroupName")}</Label>
        <Input
          id="name"
          placeholder={t("admin.addEmployeeGroup.namePlaceholder")}
          {...register("name")}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>
    </>
  );
}

export { EmployeeGroupFormFields };
