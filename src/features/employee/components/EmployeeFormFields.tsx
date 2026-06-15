import { useFormContext, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useEmployeeGroupsQuery } from "@/generated";

import type { CreateEmployeeFormValues } from "../schemas/createEmployee.schema";

function EmployeeFormFields({ isEdit = false }: { isEdit?: boolean }) {
  const { t } = useTranslation();

  const {
    register,
    setValue,
    control,
    formState: { errors },
  } = useFormContext<CreateEmployeeFormValues>();

  const isActive = useWatch({ control, name: "isActive" });

  const { data: groupsData, isLoading: groupsLoading } =
    useEmployeeGroupsQuery();
  const employeeGroups = groupsData?.employeeGroups.nodes ?? [];

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="id">{t("fields.employeeId")}</Label>
        <Input
          id="id"
          placeholder={t("admin.addEmployee.employeeIdPlaceholder")}
          disabled={isEdit}
          {...register("id")}
        />
        {isEdit && (
          <p className="text-xs text-muted-foreground">
            {t("common.cannotChange")}
          </p>
        )}
        {errors.id && (
          <p className="text-sm text-destructive">{errors.id.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="employeeGroupId">
          {t("fields.employeeGroup")}
        </Label>
        <select
          id="employeeGroupId"
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={groupsLoading}
          {...register("employeeGroupId", { valueAsNumber: true })}
        >
          <option value="">
            {groupsLoading ? "..." : `-- ${t("fields.employeeGroup")} --`}
          </option>
          {employeeGroups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.code} - {group.name}
            </option>
          ))}
        </select>
        {errors.employeeGroupId && (
          <p className="text-sm text-destructive">
            {errors.employeeGroupId.message}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName">{t("fields.firstName")}</Label>
          <Input
            id="firstName"
            placeholder={t("admin.addEmployee.firstNamePlaceholder")}
            {...register("firstName")}
          />
          {errors.firstName && (
            <p className="text-sm text-destructive">
              {errors.firstName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="lastName">{t("fields.lastName")}</Label>
          <Input
            id="lastName"
            placeholder={t("admin.addEmployee.lastNamePlaceholder")}
            {...register("lastName")}
          />
          {errors.lastName && (
            <p className="text-sm text-destructive">
              {errors.lastName.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Switch
          id="isActive"
          checked={isActive}
          onCheckedChange={(checked) => setValue("isActive", checked)}
        />
        <Label htmlFor="isActive" className="cursor-pointer">
          {t("admin.addEmployee.isActive")}
        </Label>
      </div>
    </>
  );
}

export { EmployeeFormFields };
