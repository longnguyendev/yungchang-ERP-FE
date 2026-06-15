import { type ColumnDef } from "@tanstack/react-table";
import { useTranslation } from "react-i18next";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { EmployeeGroupsQuery } from "@/generated";

type EmployeeGroupNode = EmployeeGroupsQuery["employeeGroups"]["nodes"][number];

function useEmployeeGroupColumns({
  onEdit,
}: {
  onEdit: (item: EmployeeGroupNode) => void;
}): ColumnDef<EmployeeGroupNode>[] {
  const { t } = useTranslation();

  return [
    {
      accessorKey: "code",
      header: t("fields.employeeGroupCode"),
    },
    {
      accessorKey: "name",
      header: t("fields.employeeGroupName"),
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

export { useEmployeeGroupColumns };
