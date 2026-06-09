import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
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
import { Switch } from "@/components/ui/switch";
import { useCreateEmployeeMutation } from "@/generated";

import {
  createEmployeeSchema,
  type CreateEmployeeFormValues,
} from "./schemas/createEmployee.schema";
import { translateError } from "@/helpers";

export default function AddEmployeePage() {
  const { t } = useTranslation();

  const schema = useMemo(() => createEmployeeSchema(t), [t]);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<CreateEmployeeFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      isActive: true,
    },
  });

  const isActive = useWatch({ control, name: "isActive" });

  const { mutate, isPending } = useCreateEmployeeMutation({
    onSuccess: () => {
      toast.success(t("admin.addEmployee.successToast"));
      reset();
    },
    onError: (error) => {
      const { i18nKey, params } = translateError(error);
      toast.error(t(i18nKey, params) || t("admin.addEmployee.errorToast"));
    },
  });

  const onSubmit = (values: CreateEmployeeFormValues) => {
    mutate({
      createEmployeeInput: {
        id: values.id,
        firstName: values.firstName,
        lastName: values.lastName,
        isActive: values.isActive,
      },
    });
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>{t("admin.addEmployee.title")}</CardTitle>
          <CardDescription>
            {t("admin.addEmployee.description")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="id">{t("fields.employeeId")}</Label>
              <Input
                id="id"
                placeholder={t("admin.addEmployee.employeeIdPlaceholder")}
                {...register("id")}
              />
              {errors.id && (
                <p className="text-sm text-destructive">{errors.id.message}</p>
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

            <Button type="submit" disabled={isPending}>
              {isPending
                ? t("admin.addEmployee.submitting")
                : t("admin.addEmployee.submit")}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
