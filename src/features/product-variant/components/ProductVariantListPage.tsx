import { useState, useMemo, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Search, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { FormDialog } from "@/components/ui/form-dialog";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import {
  useProductSpecsQuery,
  useProductSpecQuery,
  useProductVariantsQuery,
  useCreateProductVariantMutation,
  useUpdateProductVariantMutation,
  type ProductVariantsQuery,
} from "@/generated";
import { DEFAULT_PAGE_SIZE } from "@/constants/api";
import { translateError } from "@/helpers";
import { useThrottle } from "@/hooks";

import {
  createProductVariantSchema,
  type CreateProductVariantFormValues,
} from "../schemas/createProductVariant.schema";
import { ProductVariantFormFieldsForSpec } from "./ProductVariantFormFields";
import { useProductVariantColumns } from "./ProductVariantTableColumns";

type ProductVariantNode =
  ProductVariantsQuery["productVariants"]["nodes"][number];

export default function ProductVariantListPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  // ── Master: Product spec list ──
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const throttledSearch = useThrottle(search, 300);

  const { data: specsData, isLoading: specsLoading } = useProductSpecsQuery({
    pagination: { skip: page * DEFAULT_PAGE_SIZE, take: DEFAULT_PAGE_SIZE },
    search: throttledSearch || undefined,
  });
  const specs = specsData?.productSpecifications.nodes ?? [];
  const specsTotal = specsData?.productSpecifications.totalCount ?? 0;

  // ── Detail: Selected product spec ──
  const [selectedSpecId, setSelectedSpecId] = useState<number | null>(null);

  const { data: specDetail } = useProductSpecQuery(
    { id: selectedSpecId! },
    { enabled: selectedSpecId !== null },
  );
  const spec = specDetail?.productSpecification;

  // ── Variants table (detail) ──
  const [variantPage, setVariantPage] = useState(0);
  const { data: variantsData, isLoading: variantsLoading } =
    useProductVariantsQuery(
      {
        pagination: {
          skip: variantPage * DEFAULT_PAGE_SIZE,
          take: DEFAULT_PAGE_SIZE,
        },
        productSpecificationId: selectedSpecId ?? undefined,
      },
      { enabled: selectedSpecId !== null },
    );
  const variants = variantsData?.productVariants.nodes ?? [];
  const variantsTotal = variantsData?.productVariants.totalCount ?? 0;

  // ── Variant dialog ──
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ProductVariantNode | null>(
    null,
  );
  const isEditing = editingItem !== null;

  const schema = useMemo(() => createProductVariantSchema(t), [t]);

  const defaultValues = useMemo((): CreateProductVariantFormValues => {
    if (editingItem) {
      return {
        code: editingItem.code,
        productSpecificationId: editingItem.productSpecificationId,
        description: editingItem.description ?? "",
      };
    }
    return {
      code: "",
      productSpecificationId: selectedSpecId ?? 0,
      description: "",
    };
  }, [editingItem, selectedSpecId]);

  const form = useForm<CreateProductVariantFormValues>({
    resolver: zodResolver(schema),
  });

  const { mutate: createMutate, isPending: isCreating } =
    useCreateProductVariantMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: useProductVariantsQuery.getKey(),
        });
        toast.success(t("admin.productVariant.successToast"));
        setDialogOpen(false);
        setEditingItem(null);
      },
      onError: (error) => {
        const { i18nKey, params } = translateError(error);
        toast.error(
          t(i18nKey, params) || t("admin.productVariant.errorToast"),
        );
      },
    });

  const { mutate: updateMutate, isPending: isUpdating } =
    useUpdateProductVariantMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: useProductVariantsQuery.getKey(),
        });
        toast.success(t("admin.productVariant.successEditToast"));
        setDialogOpen(false);
        setEditingItem(null);
      },
      onError: (error) => {
        const { i18nKey, params } = translateError(error);
        toast.error(
          t(i18nKey, params) || t("admin.productVariant.errorEditToast"),
        );
      },
    });

  const isPending = isCreating || isUpdating;

  const handleOpenCreate = useCallback(() => {
    setEditingItem(null);
    setDialogOpen(true);
  }, []);

  const handleOpenEdit = useCallback((item: ProductVariantNode) => {
    setEditingItem(item);
    setDialogOpen(true);
  }, []);

  const columns = useProductVariantColumns({ onEdit: handleOpenEdit });

  const onSubmit = useCallback(
    (values: CreateProductVariantFormValues) => {
      if (isEditing && editingItem) {
        updateMutate({
          updateProductVariantInput: {
            id: editingItem.id,
            code: values.code,
            productSpecificationId: values.productSpecificationId,
            description: values.description || null,
          },
        });
      } else {
        createMutate({
          createProductVariantInput: {
            code: values.code,
            productSpecificationId: values.productSpecificationId,
            description: values.description || null,
          },
        });
      }
    },
    [isEditing, editingItem, createMutate, updateMutate],
  );

  // ── Detail view ──
  if (selectedSpecId !== null) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setSelectedSpecId(null);
            setVariantPage(0);
          }}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t("common.back")}
        </Button>

        {spec && (
          <div className="rounded-lg border bg-card p-6">
            <h2 className="mb-4 text-lg font-semibold">{spec.code}</h2>
            <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3 md:grid-cols-4">
              <InfoItem label={t("fields.width")} value={String(spec.width)} />
              <InfoItem
                label={t("fields.height")}
                value={String(spec.height)}
              />
              <InfoItem
                label={t("fields.area")}
                value={spec.area != null ? String(spec.area) : "-"}
              />
              <InfoItem label={t("fields.pik")} value={String(spec.pik)} />
              <InfoItem label={t("fields.shape")} value={spec.shape ?? "-"} />
              <InfoItem
                label={t("fields.description")}
                value={spec.description ?? "-"}
              />
            </div>
          </div>
        )}

        <PageHeader
          title={t("admin.productVariant.title")}
          description={t("admin.productVariant.description")}
          action={
            <Button onClick={handleOpenCreate}>
              <Plus className="h-4 w-4" />
              {t("admin.productVariant.submit")}
            </Button>
          }
        />

        <DataTable
          columns={columns}
          data={variants}
          totalCount={variantsTotal}
          pageSize={DEFAULT_PAGE_SIZE}
          pageIndex={variantPage}
          onPageChange={setVariantPage}
          loading={variantsLoading}
        />

        <FormDialog
          title={
            isEditing
              ? t("admin.productVariant.editTitle")
              : t("admin.productVariant.title")
          }
          description={t("admin.productVariant.description")}
          form={form}
          submitLabel={
            isEditing ? t("common.save") : t("admin.productVariant.submit")
          }
          submittingLabel={t("admin.productVariant.submitting")}
          isSubmitting={isPending}
          onSubmit={onSubmit}
          open={dialogOpen}
          onOpenChange={(open) => {
            if (!open) setEditingItem(null);
            setDialogOpen(open);
          }}
          defaultValues={defaultValues}
        >
          <ProductVariantFormFieldsForSpec isEdit={isEditing} />
        </FormDialog>
      </div>
    );
  }

  // ── Master view: Product spec list ──
  return (
    <div className="space-y-6">
      <PageHeader
        title={t("admin.productVariant.title")}
        description={t("admin.productVariant.description")}
        action={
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
        }
      />

      <DataTable
        columns={specColumns({ onSelect: setSelectedSpecId, t })}
        data={specs}
        totalCount={specsTotal}
        pageSize={DEFAULT_PAGE_SIZE}
        pageIndex={page}
        onPageChange={(p) => {
          setPage(p);
          setSelectedSpecId(null);
        }}
        loading={specsLoading}
      />
    </div>
  );
}

// ── Helpers ──

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-muted-foreground">{label}</span>
      <p className="font-medium">{value}</p>
    </div>
  );
}

import type { ColumnDef } from "@tanstack/react-table";
import type { TFunction } from "i18next";
import type { ProductSpecsQuery } from "@/generated";

type SpecNode = ProductSpecsQuery["productSpecifications"]["nodes"][number];

function specColumns({
  onSelect,
  t,
}: {
  onSelect: (id: number) => void;
  t: TFunction;
}): ColumnDef<SpecNode>[] {
  return [
    {
      accessorKey: "code",
      header: t("fields.code"),
      cell: ({ getValue, row }) => (
        <button
          type="button"
          className="font-medium text-primary hover:underline"
          onClick={() => onSelect(row.original.id)}
        >
          {getValue<string>()}
        </button>
      ),
    },
    {
      accessorKey: "width",
      header: t("fields.width"),
      cell: ({ getValue }) => {
        const v = getValue<number>();
        return v != null ? String(v) : "-";
      },
    },
    {
      accessorKey: "height",
      header: t("fields.height"),
      cell: ({ getValue }) => {
        const v = getValue<number>();
        return v != null ? String(v) : "-";
      },
    },
    {
      accessorKey: "pik",
      header: t("fields.pik"),
      cell: ({ getValue }) => {
        const v = getValue<number>();
        return v != null ? String(v) : "-";
      },
    },
    {
      accessorKey: "shape",
      header: t("fields.shape"),
      cell: ({ getValue }) => getValue<string | null>() ?? "-",
    },
  ];
}
