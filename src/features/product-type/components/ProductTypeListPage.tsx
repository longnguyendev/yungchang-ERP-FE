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
  useProductTypesQuery,
  useCreateProductTypeMutation,
  useUpdateProductTypeMutation,
  type ProductTypesQuery,
} from "@/generated";
import { translateError } from "@/helpers";
import { zodResolver } from "@hookform/resolvers/zod";

import { ProductTypeFormFields } from "./ProductTypeFormFields";
import { useProductTypeColumns } from "./ProductTypeTableColumns";
import {
  createProductTypeSchema,
  type CreateProductTypeFormValues,
} from "../schemas/createProductType.schema";

type ProductTypeNode = ProductTypesQuery["productTypes"]["nodes"][number];

export default function ProductTypeListPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ProductTypeNode | null>(null);
  const isEditing = editingItem !== null;

  const defaultValues = useMemo(() => {
    if (editingItem) {
      return { code: editingItem.code, name: editingItem.name };
    }
    return {};
  }, [editingItem]);

  const schema = useMemo(() => createProductTypeSchema(t), [t]);

  const { data, isLoading } = useProductTypesQuery({
    pagination: { skip: page * DEFAULT_PAGE_SIZE, take: DEFAULT_PAGE_SIZE },
  });
  const productTypes = data?.productTypes.nodes ?? [];
  const totalCount = data?.productTypes.totalCount ?? 0;

  const { mutate: create, isPending: isCreating } =
    useCreateProductTypeMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: useProductTypesQuery.getKey(),
        });
        toast.success(t("admin.addProductType.successToast"));
        setDialogOpen(false);
        setEditingItem(null);
      },
      onError: (error) => {
        const { i18nKey, params } = translateError(error);
        toast.error(
          t(i18nKey, params) || t("admin.addProductType.errorToast"),
        );
      },
    });

  const { mutate: update, isPending: isUpdating } =
    useUpdateProductTypeMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: useProductTypesQuery.getKey(),
        });
        toast.success(t("admin.addProductType.successEditToast"));
        setDialogOpen(false);
        setEditingItem(null);
      },
      onError: (error) => {
        const { i18nKey, params } = translateError(error);
        toast.error(
          t(i18nKey, params) || t("admin.addProductType.errorEditToast"),
        );
      },
    });

  const isPending = isCreating || isUpdating;

  const form = useForm<CreateProductTypeFormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = useCallback(
    (values: CreateProductTypeFormValues) => {
      if (isEditing && editingItem) {
        update({
          updateProductTypeInput: {
            id: editingItem.id,
            code: values.code,
            name: values.name,
          },
        });
      } else {
        create({
          createProductTypeInput: {
            code: values.code,
            name: values.name,
          },
        });
      }
    },
    [isEditing, editingItem, create, update],
  );

  const columns = useProductTypeColumns({
    onEdit: (item) => {
      setEditingItem(item);
      setDialogOpen(true);
    },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("admin.addProductType.title")}
        description={t("admin.addProductType.description")}
        action={
          <Button
            onClick={() => {
              setEditingItem(null);
              setDialogOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            {t("admin.addProductType.submit")}
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={productTypes}
        totalCount={totalCount}
        pageSize={DEFAULT_PAGE_SIZE}
        pageIndex={page}
        onPageChange={setPage}
        loading={isLoading}
      />

      <FormDialog
        title={
          isEditing
            ? t("admin.addProductType.editTitle")
            : t("admin.addProductType.title")
        }
        description={t("admin.addProductType.description")}
        form={form}
        submitLabel={t("common.save")}
        submittingLabel={t("admin.addProductType.submitting")}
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
        <ProductTypeFormFields isEdit={isEditing} />
      </FormDialog>
    </div>
  );
}
