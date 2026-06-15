import { type ColumnDef } from "@tanstack/react-table";
import { useTranslation } from "react-i18next";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ProductSpecsQuery } from "@/generated";

type ProductSpecNode = ProductSpecsQuery["productSpecifications"]["nodes"][number];

function useProductSpecColumns({
  onEdit,
}: {
  onEdit: (item: ProductSpecNode) => void;
}): ColumnDef<ProductSpecNode>[] {
  const { t } = useTranslation();

  return [
    { accessorKey: "code", header: t("fields.code") },
    {
      accessorKey: "width",
      header: t("fields.width"),
      cell: ({ getValue }) => {
        const val = getValue<number>();
        return val != null ? String(val) : "-";
      },
    },
    {
      accessorKey: "height",
      header: t("fields.height"),
      cell: ({ getValue }) => {
        const val = getValue<number>();
        return val != null ? String(val) : "-";
      },
    },
    {
      accessorKey: "area",
      header: t("fields.area"),
      cell: ({ getValue }) => {
        const val = getValue<number | null>();
        return val != null ? String(val) : "-";
      },
    },
    {
      accessorKey: "pik",
      header: t("fields.pik"),
      cell: ({ getValue }) => {
        const val = getValue<number>();
        return val != null ? String(val) : "-";
      },
    },
    {
      accessorKey: "shape",
      header: t("fields.shape"),
      cell: ({ getValue }) => getValue<string | null>() ?? "-",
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

export { useProductSpecColumns };
