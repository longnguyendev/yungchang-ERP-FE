import { useState, useMemo, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { FormDialog } from "@/components/ui/form-dialog";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import {
  useProductSpecsQuery,
  useCreateProductSpecMutation,
  useUpdateProductSpecMutation,
  type ProductSpecsQuery,
} from "@/generated";
import { DEFAULT_PAGE_SIZE } from "@/constants/api";
import { translateError } from "@/helpers";
import { useThrottle } from "@/hooks";

import {
  createProductSpecSchema,
  type CreateProductSpecFormValues,
} from "../schemas/createProductSpec.schema";
import { ProductSpecFormFields } from "./ProductSpecFormFields";
import { useProductSpecColumns } from "./ProductSpecTableColumns";
type ProductSpecNode =
  ProductSpecsQuery["productSpecifications"]["nodes"][number];

export default function ProductSpecListPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ProductSpecNode | null>(null);
  const [search, setSearch] = useState("");
  const throttledSearch = useThrottle(search, 300);
  const isEditing = editingItem !== null;

  const schema = useMemo(() => createProductSpecSchema(t), [t]);

  const defaultValues = useMemo((): CreateProductSpecFormValues => {
    if (editingItem) {
      return {
        code: editingItem.code,
        area: editingItem.area ?? undefined,
        width: editingItem.width,
        height: editingItem.height,
        pik: editingItem.pik,
        shape: editingItem.shape ?? "",
        description: editingItem.description ?? "",
      };
    }
    return { code: "", width: 0, height: 0, pik: 0, shape: "", description: "" };
  }, [editingItem]);

  // ── List query ──
  const { data, isLoading } = useProductSpecsQuery({
    pagination: { skip: page * DEFAULT_PAGE_SIZE, take: DEFAULT_PAGE_SIZE },
    search: throttledSearch || undefined,
  });
  const items = data?.productSpecifications.nodes ?? [];
  const totalCount = data?.productSpecifications.totalCount ?? 0;

  // ── Form ──
  const form = useForm<CreateProductSpecFormValues>({
    resolver: zodResolver(schema),
  });

  // ── Create mutation ──
  const { mutate: createMutate, isPending: isCreating } =
    useCreateProductSpecMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: useProductSpecsQuery.getKey(),
        });
        toast.success(t("admin.productSpec.successToast"));
        setDialogOpen(false);
        setEditingItem(null);
      },
      onError: (error) => {
        const { i18nKey, params } = translateError(error);
        toast.error(
          t(i18nKey, params) || t("admin.productSpec.errorToast"),
        );
      },
    });

  // ── Update mutation ──
  const { mutate: updateMutate, isPending: isUpdating } =
    useUpdateProductSpecMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: useProductSpecsQuery.getKey(),
        });
        toast.success(t("admin.productSpec.successEditToast"));
        setDialogOpen(false);
        setEditingItem(null);
      },
      onError: (error) => {
        const { i18nKey, params } = translateError(error);
        toast.error(
          t(i18nKey, params) || t("admin.productSpec.errorEditToast"),
        );
      },
    });

  const isPending = isCreating || isUpdating;

  // ── Handlers ──
  const handleOpenCreate = useCallback(() => {
    setEditingItem(null);
    setDialogOpen(true);
  }, []);

  const handleOpenEdit = useCallback((item: ProductSpecNode) => {
    setEditingItem(item);
    setDialogOpen(true);
  }, []);

  const columns = useProductSpecColumns({ onEdit: handleOpenEdit });

  const onSubmit = useCallback(
    (values: CreateProductSpecFormValues) => {
      if (isEditing && editingItem) {
        updateMutate({
          updateProductSpecificationInput: {
            id: editingItem.id,
            code: values.code,
            area: values.area ?? null,
            width: values.width,
            height: values.height,
            pik: values.pik,
            shape: values.shape || null,
            description: values.description || null,
          },
        });
      } else {
        createMutate({
          createProductSpecificationInput: {
            code: values.code,
            area: values.area ?? null,
            width: values.width,
            height: values.height,
            pik: values.pik,
            shape: values.shape || null,
            description: values.description || null,
          },
        });
      }
    },
    [isEditing, editingItem, createMutate, updateMutate],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("admin.productSpec.title")}
        description={t("admin.productSpec.description")}
        action={
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder={t("admin.productSpec.searchPlaceholder")}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(0);
                }}
                className="w-52 pl-8"
              />
            </div>
            <Button onClick={handleOpenCreate}>
              <Plus className="h-4 w-4" />
              {t("admin.productSpec.submit")}
            </Button>
          </div>
        }
      />

      <DataTable
        columns={columns}
        data={items}
        totalCount={totalCount}
        pageSize={DEFAULT_PAGE_SIZE}
        pageIndex={page}
        onPageChange={setPage}
        loading={isLoading}
      />

      <FormDialog
        title={
          isEditing
            ? t("admin.productSpec.editTitle")
            : t("admin.productSpec.title")
        }
        description={t("admin.productSpec.description")}
        form={form}
        submitLabel={
          isEditing ? t("common.save") : t("admin.productSpec.submit")
        }
        submittingLabel={t("admin.productSpec.submitting")}
        isSubmitting={isPending}
        onSubmit={onSubmit}
        open={dialogOpen}
        onOpenChange={(open) => {
          if (!open) setEditingItem(null);
          setDialogOpen(open);
        }}
        defaultValues={defaultValues}
      >
        <ProductSpecFormFields isEdit={isEditing} />
      </FormDialog>
    </div>
  );
}
