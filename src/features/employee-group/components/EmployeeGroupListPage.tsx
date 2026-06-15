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
  useEmployeeGroupsQuery,
  useCreateEmployeeGroupMutation,
  useUpdateEmployeeGroupMutation,
  type EmployeeGroupsQuery,
} from "@/generated";
import { DEFAULT_PAGE_SIZE } from "@/constants/api";
import { translateError } from "@/helpers";

import {
  createEmployeeGroupSchema,
  type CreateEmployeeGroupFormValues,
} from "../schemas/createEmployeeGroup.schema";
import { EmployeeGroupFormFields } from "./EmployeeGroupFormFields";
import { useEmployeeGroupColumns } from "./EmployeeGroupTableColumns";
type EmployeeGroupNode = EmployeeGroupsQuery["employeeGroups"]["nodes"][number];

export default function EmployeeGroupListPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<EmployeeGroupNode | null>(
    null,
  );
  const isEditing = editingItem !== null;

  const defaultValues = useMemo(() => {
    if (editingItem) {
      return { code: editingItem.code, name: editingItem.name };
    }
    return {};
  }, [editingItem]);

  const schema = useMemo(() => createEmployeeGroupSchema(t), [t]);

  // ── List query ──
  const { data, isLoading } = useEmployeeGroupsQuery({
    pagination: { skip: page * DEFAULT_PAGE_SIZE, take: DEFAULT_PAGE_SIZE },
  });
  const groups = data?.employeeGroups.nodes ?? [];
  const totalCount = data?.employeeGroups.totalCount ?? 0;

  // ── Form ──
  const form = useForm<CreateEmployeeGroupFormValues>({
    resolver: zodResolver(schema),
  });

  // ── Create mutation ──
  const { mutate: create, isPending: isCreating } =
    useCreateEmployeeGroupMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: useEmployeeGroupsQuery.getKey(),
        });
        toast.success(t("admin.addEmployeeGroup.successToast"));
        setDialogOpen(false);
        setEditingItem(null);
      },
      onError: (error) => {
        const { i18nKey, params } = translateError(error);
        toast.error(
          t(i18nKey, params) || t("admin.addEmployeeGroup.errorToast"),
        );
      },
    });

  // ── Update mutation ──
  const { mutate: update, isPending: isUpdating } =
    useUpdateEmployeeGroupMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: useEmployeeGroupsQuery.getKey(),
        });
        toast.success(t("admin.addEmployeeGroup.successEditToast"));
        setDialogOpen(false);
        setEditingItem(null);
      },
      onError: (error) => {
        const { i18nKey, params } = translateError(error);
        toast.error(
          t(i18nKey, params) || t("admin.addEmployeeGroup.errorEditToast"),
        );
      },
    });

  const isPending = isCreating || isUpdating;

  const handleOpenCreate = useCallback(() => {
    setEditingItem(null);
    setDialogOpen(true);
  }, []);

  const handleOpenEdit = useCallback((item: EmployeeGroupNode) => {
    setEditingItem(item);
    setDialogOpen(true);
  }, []);

  const columns = useEmployeeGroupColumns({ onEdit: handleOpenEdit });

  const onSubmit = useCallback(
    (values: CreateEmployeeGroupFormValues) => {
      if (isEditing && editingItem) {
        update({
          updateEmployeeGroupInput: {
            id: editingItem.id,
            code: values.code,
            name: values.name,
          },
        });
      } else {
        create({
          createEmployeeGroupInput: {
            code: values.code,
            name: values.name,
          },
        });
      }
    },
    [isEditing, editingItem, create, update],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("admin.addEmployeeGroup.title")}
        description={t("admin.addEmployeeGroup.description")}
        action={
          <Button onClick={handleOpenCreate}>
            <Plus className="h-4 w-4" />
            {t("admin.addEmployeeGroup.submit")}
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={groups}
        totalCount={totalCount}
        pageSize={DEFAULT_PAGE_SIZE}
        pageIndex={page}
        onPageChange={setPage}
        loading={isLoading}
      />

      <FormDialog
        title={
          isEditing
            ? t("admin.addEmployeeGroup.editTitle")
            : t("admin.addEmployeeGroup.title")
        }
        description={t("admin.addEmployeeGroup.description")}
        form={form}
        submitLabel={
          isEditing
            ? t("common.save")
            : t("admin.addEmployeeGroup.submit")
        }
        submittingLabel={t("admin.addEmployeeGroup.submitting")}
        isSubmitting={isPending}
        onSubmit={onSubmit}
        open={dialogOpen}
        onOpenChange={(open) => {
          if (!open) setEditingItem(null);
          setDialogOpen(open);
        }}
        defaultValues={defaultValues}
      >
        <EmployeeGroupFormFields isEdit={isEditing} />
      </FormDialog>
    </div>
  );
}
