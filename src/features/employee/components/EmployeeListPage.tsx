import { useState, useMemo, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { FormDialog } from "@/components/ui/form-dialog";
import { PageHeader } from "@/components/ui/page-header";
import {
  useEmployeesQuery,
  useCreateEmployeeMutation,
  useUpdateEmployeeMutation,
  useEmployeeGroupsQuery,
  type EmployeesQuery,
} from "@/generated";
import { DEFAULT_PAGE_SIZE } from "@/constants/api";
import { translateError } from "@/helpers";

import {
  createEmployeeSchema,
  type CreateEmployeeFormValues,
} from "../schemas/createEmployee.schema";
import { EmployeeFormFields } from "./EmployeeFormFields";
import { useEmployeeColumns } from "./EmployeeTableColumns";
type EmployeeNode = EmployeesQuery["employees"]["nodes"][number];

export default function EmployeeListPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<EmployeeNode | null>(null);
  const isEditing = editingItem !== null;

  const defaultValues = useMemo(() => {
    if (editingItem) {
      return {
        id: editingItem.id,
        firstName: editingItem.firstName,
        lastName: editingItem.lastName,
        employeeGroupId: editingItem.employeeGroupId,
        isActive: editingItem.isActive,
      };
    }
    return { isActive: true };
  }, [editingItem]);

  const schema = useMemo(() => createEmployeeSchema(t), [t]);

  // ── List query ──
  const { data, isLoading } = useEmployeesQuery({
    pagination: { skip: page * DEFAULT_PAGE_SIZE, take: DEFAULT_PAGE_SIZE },
  });
  const employees = data?.employees.nodes ?? [];
  const totalCount = data?.employees.totalCount ?? 0;

  // Pre-fetch all groups for the form select dropdown
  useEmployeeGroupsQuery();

  // ── Form ──
  const form = useForm<CreateEmployeeFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { isActive: true },
  });

  // ── Create mutation ──
  const { mutate: create, isPending: isCreating } =
    useCreateEmployeeMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: useEmployeesQuery.getKey(),
        });
        toast.success(t("admin.addEmployee.successToast"));
        setDialogOpen(false);
        setEditingItem(null);
      },
      onError: (error) => {
        const { i18nKey, params } = translateError(error);
        toast.error(
          t(i18nKey, params) || t("admin.addEmployee.errorToast"),
        );
      },
    });

  // ── Update mutation ──
  const { mutate: update, isPending: isUpdating } =
    useUpdateEmployeeMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: useEmployeesQuery.getKey(),
        });
        toast.success(t("admin.addEmployee.successEditToast"));
        setDialogOpen(false);
        setEditingItem(null);
      },
      onError: (error) => {
        const { i18nKey, params } = translateError(error);
        toast.error(
          t(i18nKey, params) || t("admin.addEmployee.errorEditToast"),
        );
      },
    });

  const isPending = isCreating || isUpdating;

  const handleOpenCreate = useCallback(() => {
    setEditingItem(null);
    setDialogOpen(true);
  }, []);

  const handleOpenEdit = useCallback((item: EmployeeNode) => {
    setEditingItem(item);
    setDialogOpen(true);
  }, []);

  const columns = useEmployeeColumns({ onEdit: handleOpenEdit });

  const onSubmit = useCallback(
    (values: CreateEmployeeFormValues) => {
      if (isEditing && editingItem) {
        update({
          updateEmployeeInput: {
            id: editingItem.id,
            firstName: values.firstName,
            lastName: values.lastName,
            employeeGroupId: values.employeeGroupId,
            isActive: values.isActive,
          },
        });
      } else {
        create({
          createEmployeeInput: {
            id: values.id,
            firstName: values.firstName,
            lastName: values.lastName,
            employeeGroupId: values.employeeGroupId,
            isActive: values.isActive,
          },
        });
      }
    },
    [isEditing, editingItem, create, update],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("admin.addEmployee.title")}
        description={t("admin.addEmployee.description")}
        action={
          <Button onClick={handleOpenCreate}>
            <Plus className="h-4 w-4" />
            {t("admin.addEmployee.submit")}
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={employees}
        totalCount={totalCount}
        pageSize={DEFAULT_PAGE_SIZE}
        pageIndex={page}
        onPageChange={setPage}
        loading={isLoading}
      />

      <FormDialog
        title={
          isEditing
            ? t("admin.addEmployee.editTitle")
            : t("admin.addEmployee.title")
        }
        description={t("admin.addEmployee.description")}
        form={form}
        submitLabel={
          isEditing ? t("common.save") : t("admin.addEmployee.submit")
        }
        submittingLabel={t("admin.addEmployee.submitting")}
        isSubmitting={isPending}
        onSubmit={onSubmit}
        open={dialogOpen}
        onOpenChange={(open) => {
          if (!open) setEditingItem(null);
          setDialogOpen(open);
        }}
        defaultValues={defaultValues}
      >
        <EmployeeFormFields isEdit={isEditing} />
      </FormDialog>
    </div>
  );
}
