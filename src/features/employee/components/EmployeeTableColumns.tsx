import { type ColumnDef } from "@tanstack/react-table";
import { useTranslation } from "react-i18next";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { EmployeesQuery } from "@/generated";

type EmployeeNode = EmployeesQuery["employees"]["nodes"][number];

function useEmployeeColumns({
  onEdit,
}: {
  onEdit: (item: EmployeeNode) => void;
}): ColumnDef<EmployeeNode>[] {
  const { t } = useTranslation();

  return [
    {
      accessorKey: "id",
      header: t("fields.employeeId"),
    },
    {
      accessorKey: "firstName",
      header: t("fields.firstName"),
    },
    {
      accessorKey: "lastName",
      header: t("fields.lastName"),
    },
    {
      accessorKey: "employeeGroup",
      header: t("fields.employeeGroup"),
      cell: ({ getValue }) => {
        const group = getValue<EmployeeNode["employeeGroup"]>();
        return group?.code ? `${group.code} - ${group.name}` : "-";
      },
    },
    {
      accessorKey: "isActive",
      header: t("admin.addEmployee.isActive"),
      cell: ({ getValue }) =>
        getValue<boolean>() ? t("common.active") : t("common.inactive"),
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

export { useEmployeeColumns };
