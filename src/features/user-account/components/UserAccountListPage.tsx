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
  useUserAccountsQuery,
  useCreateUserAccountMutation,
  useUpdateUserAccountMutation,
  type UserAccountsQuery,
} from "@/generated";
import { DEFAULT_PAGE_SIZE } from "@/constants/api";
import { translateError } from "@/helpers";

import {
  createUserAccountSchema,
  type CreateUserAccountFormValues,
} from "../schemas/createUserAccount.schema";
import { UserAccountFormFields } from "./UserAccountFormFields";
import { useUserAccountColumns } from "./UserAccountTableColumns";
type UserAccountNode = UserAccountsQuery["userAccounts"]["nodes"][number];

export default function UserAccountListPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<UserAccountNode | null>(null);
  const isEditing = editingItem !== null;

  const defaultValues = useMemo(() => {
    if (editingItem) {
      return {
        employeeId: editingItem.employeeId,
        username: editingItem.username,
        email: editingItem.email ?? "",
        password: "",
        isActive: editingItem.isActive,
      };
    }
    return { isActive: true };
  }, [editingItem]);

  const schema = useMemo(() => createUserAccountSchema(t), [t]);

  // ── List query ──
  const { data, isLoading } = useUserAccountsQuery({
    pagination: { skip: page * DEFAULT_PAGE_SIZE, take: DEFAULT_PAGE_SIZE },
  });
  const userAccounts = data?.userAccounts.nodes ?? [];
  const totalCount = data?.userAccounts.totalCount ?? 0;

  // ── Form ──
  const form = useForm<CreateUserAccountFormValues>({
    resolver: zodResolver(schema),
  });

  // ── Create mutation ──
  const { mutate: create, isPending: isCreating } =
    useCreateUserAccountMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: useUserAccountsQuery.getKey(),
        });
        toast.success(t("admin.addUserAccount.successToast"));
        setDialogOpen(false);
        setEditingItem(null);
      },
      onError: (error) => {
        const { i18nKey, params } = translateError(error);
        toast.error(t(i18nKey, params));
      },
    });

  // ── Update mutation ──
  const { mutate: update, isPending: isUpdating } =
    useUpdateUserAccountMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: useUserAccountsQuery.getKey(),
        });
        toast.success(t("admin.addUserAccount.successEditToast"));
        setDialogOpen(false);
        setEditingItem(null);
      },
      onError: (error) => {
        const { i18nKey, params } = translateError(error);
        toast.error(
          t(i18nKey, params) || t("admin.addUserAccount.errorEditToast"),
        );
      },
    });

  const isPending = isCreating || isUpdating;

  const handleOpenCreate = useCallback(() => {
    setEditingItem(null);
    setDialogOpen(true);
  }, []);

  const handleOpenEdit = useCallback((item: UserAccountNode) => {
    setEditingItem(item);
    setDialogOpen(true);
  }, []);

  const columns = useUserAccountColumns({ onEdit: handleOpenEdit });

  const onSubmit = useCallback(
    (values: CreateUserAccountFormValues) => {
      if (isEditing && editingItem) {
        update({
          employeeId: editingItem.employeeId,
          updateUserAccountInput: {
            username: values.username,
            email: values.email || null,
            ...(values.password ? { password: values.password } : {}),
            isActive: values.isActive,
          } as never,
        });
      } else {
        // Manual password validation for create mode
        if (!values.password || values.password.length < 8) {
          form.setError("password", {
            message: t("validation.minLength", {
              field: t("fields.password"),
              min: 8,
            }),
          });
          return;
        }
        create({
          createUserAccountInput: {
            employeeId: values.employeeId,
            username: values.username,
            email: values.email || null,
            password: values.password,
            isActive: values.isActive,
          } as never,
        });
      }
    },
    [isEditing, editingItem, create, update, form, t],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("admin.addUserAccount.title")}
        description={t("admin.addUserAccount.description")}
        action={
          <Button onClick={handleOpenCreate}>
            <Plus className="h-4 w-4" />
            {t("admin.addUserAccount.submit")}
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={userAccounts}
        totalCount={totalCount}
        pageSize={DEFAULT_PAGE_SIZE}
        pageIndex={page}
        onPageChange={setPage}
        loading={isLoading}
      />

      <FormDialog
        title={
          isEditing
            ? t("admin.addUserAccount.editTitle")
            : t("admin.addUserAccount.title")
        }
        description={t("admin.addUserAccount.description")}
        form={form}
        submitLabel={
          isEditing
            ? t("common.save")
            : t("admin.addUserAccount.submit")
        }
        submittingLabel={t("admin.addUserAccount.submitting")}
        isSubmitting={isPending}
        onSubmit={onSubmit}
        open={dialogOpen}
        onOpenChange={(open) => {
          if (!open) setEditingItem(null);
          setDialogOpen(open);
        }}
        defaultValues={defaultValues}
      >
        <UserAccountFormFields isEdit={isEditing} />
      </FormDialog>
    </div>
  );
}
