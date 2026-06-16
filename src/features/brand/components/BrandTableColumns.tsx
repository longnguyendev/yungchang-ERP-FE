import type { BrandsQuery } from "@/generated";
import type { ColumnDef } from "@tanstack/react-table";
import { Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";

type BrandNode = BrandsQuery["brands"]["nodes"][number];

export function useBrandColumns({
  onEdit,
}: {
  onEdit: (item: BrandNode) => void;
}): ColumnDef<BrandNode>[] {
  const { t } = useTranslation();

  return [
    {
      accessorKey: "code",
      header: t("fields.brandCode"),
    },
    {
      accessorKey: "name",
      header: t("fields.brandName"),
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
