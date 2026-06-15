import { type ColumnDef } from "@tanstack/react-table";
import { useTranslation } from "react-i18next";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ProductVariantsQuery } from "@/generated";

type ProductVariantNode = ProductVariantsQuery["productVariants"]["nodes"][number];

function useProductVariantColumns({
  onEdit,
}: {
  onEdit: (item: ProductVariantNode) => void;
}): ColumnDef<ProductVariantNode>[] {
  const { t } = useTranslation();

  return [
    { accessorKey: "code", header: t("fields.code") },
    {
      accessorKey: "description",
      header: t("fields.description"),
      cell: ({ getValue }) => {
        const val = getValue<string | null>();
        return val ?? "-";
      },
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => onEdit(row.original)}
          title={t("common.edit")}
        >
          <Pencil className="h-3.5 w-3.5" />
        </Button>
      ),
    },
  ];
}

export { useProductVariantColumns };
