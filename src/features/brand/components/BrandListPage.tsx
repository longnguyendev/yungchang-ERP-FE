import { useCallback, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { FormDialog } from "@/components/ui/form-dialog";
import { PageHeader } from "@/components/ui/page-header";
import { DEFAULT_PAGE_SIZE } from "@/constants/api";
import {
  useBrandsQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  type BrandsQuery,
} from "@/generated";
import { translateError } from "@/helpers";
import { zodResolver } from "@hookform/resolvers/zod";

import { BrandFormFields } from "./BrandFormFields";
import { useBrandColumns } from "./BrandTableColumns";
import {
  createBrandSchema,
  type CreateBrandFormValues,
} from "../schemas/createBrand.schema";

type BrandNode = BrandsQuery["brands"]["nodes"][number];

export default function BrandListPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<BrandNode | null>(null);
  const isEditing = editingItem !== null;

  const defaultValues = useMemo(() => {
    if (editingItem) {
      return { code: editingItem.code, name: editingItem.name };
    }
    return {};
  }, [editingItem]);

  const schema = useMemo(() => createBrandSchema(t), [t]);

  const { data, isLoading } = useBrandsQuery({
    pagination: { skip: page * DEFAULT_PAGE_SIZE, take: DEFAULT_PAGE_SIZE },
  });
  const brands = data?.brands.nodes ?? [];
  const totalCount = data?.brands.totalCount ?? 0;

  const { mutate: create, isPending: isCreating } = useCreateBrandMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: useBrandsQuery.getKey() });
      toast.success(t("admin.addBrand.successToast"));
      setDialogOpen(false);
      setEditingItem(null);
    },
    onError: (error) => {
      const { i18nKey, params } = translateError(error);
      toast.error(
        t(i18nKey, params) || t("admin.addBrand.errorToast"),
      );
    },
  });

  const { mutate: update, isPending: isUpdating } = useUpdateBrandMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: useBrandsQuery.getKey() });
      toast.success(t("admin.addBrand.successEditToast"));
      setDialogOpen(false);
      setEditingItem(null);
    },
    onError: (error) => {
      const { i18nKey, params } = translateError(error);
      toast.error(
        t(i18nKey, params) || t("admin.addBrand.errorEditToast"),
      );
    },
  });

  const isPending = isCreating || isUpdating;

  const form = useForm<CreateBrandFormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = useCallback(
    (values: CreateBrandFormValues) => {
      if (isEditing && editingItem) {
        update({
          updateBrandInput: {
            id: editingItem.id,
            code: values.code,
            name: values.name,
          },
        });
      } else {
        create({
          createBrandInput: {
            code: values.code,
            name: values.name,
          },
        });
      }
    },
    [isEditing, editingItem, create, update],
  );

  const columns = useBrandColumns({
    onEdit: (item) => {
      setEditingItem(item);
      setDialogOpen(true);
    },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("admin.addBrand.title")}
        description={t("admin.addBrand.description")}
        action={
          <Button
            onClick={() => {
              setEditingItem(null);
              setDialogOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            {t("admin.addBrand.submit")}
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={brands}
        totalCount={totalCount}
        pageSize={DEFAULT_PAGE_SIZE}
        pageIndex={page}
        onPageChange={setPage}
        loading={isLoading}
      />

      <FormDialog
        title={
          isEditing
            ? t("admin.addBrand.editTitle")
            : t("admin.addBrand.title")
        }
        description={t("admin.addBrand.description")}
        form={form}
        submitLabel={t("common.save")}
        submittingLabel={t("admin.addBrand.submitting")}
        isSubmitting={isPending}
        onSubmit={onSubmit}
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) {
            setEditingItem(null);
          }
        }}
        defaultValues={defaultValues}
      >
        <BrandFormFields isEdit={isEditing} />
      </FormDialog>
    </div>
  );
}
