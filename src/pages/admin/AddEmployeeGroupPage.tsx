import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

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
import { useCreateEmployeeGroupMutation, useEmployeeGroupsQuery } from "@/generated";

import {
  createEmployeeGroupSchema,
  type CreateEmployeeGroupFormValues,
} from "./schemas/createEmployeeGroup.schema";
import { translateError } from "@/helpers";

export default function AddEmployeeGroupPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const schema = useMemo(() => createEmployeeGroupSchema(t), [t]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateEmployeeGroupFormValues>({
    resolver: zodResolver(schema),
  });

  const { mutate, isPending } = useCreateEmployeeGroupMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: useEmployeeGroupsQuery.getKey() });
      toast.success(t("admin.addEmployeeGroup.successToast"));
      reset();
    },
    onError: (error) => {
      const { i18nKey, params } = translateError(error);
      toast.error(t(i18nKey, params) || t("admin.addEmployeeGroup.errorToast"));
    },
  });

  const onSubmit = (values: CreateEmployeeGroupFormValues) => {
    mutate({
      createEmployeeGroupInput: {
        code: values.code,
        name: values.name,
      },
    });
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>{t("admin.addEmployeeGroup.title")}</CardTitle>
          <CardDescription>
            {t("admin.addEmployeeGroup.description")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="code">{t("fields.employeeGroupCode")}</Label>
              <Input
                id="code"
                placeholder={t("admin.addEmployeeGroup.codePlaceholder")}
                autoFocus
                {...register("code")}
              />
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

            <Button type="submit" disabled={isPending}>
              {isPending
                ? t("admin.addEmployeeGroup.submitting")
                : t("admin.addEmployeeGroup.submit")}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
