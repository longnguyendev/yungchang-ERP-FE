import type { ProductTypesQuery } from "@/generated";
import type { ColumnDef } from "@tanstack/react-table";
import { Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";

type ProductTypeNode = ProductTypesQuery["productTypes"]["nodes"][number];

export function useProductTypeColumns({
  onEdit,
}: {
  onEdit: (item: ProductTypeNode) => void;
}): ColumnDef<ProductTypeNode>[] {
  const { t } = useTranslation();

  return [
    {
      accessorKey: "code",
      header: t("fields.productTypeCode"),
    },
    {
      accessorKey: "name",
      header: t("fields.productTypeName"),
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
