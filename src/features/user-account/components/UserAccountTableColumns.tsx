import { type ColumnDef } from "@tanstack/react-table";
import { useTranslation } from "react-i18next";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { UserAccountsQuery } from "@/generated";

type UserAccountNode = UserAccountsQuery["userAccounts"]["nodes"][number];

function useUserAccountColumns({
  onEdit,
}: {
  onEdit: (item: UserAccountNode) => void;
}): ColumnDef<UserAccountNode>[] {
  const { t } = useTranslation();

  return [
    {
      accessorKey: "employeeId",
      header: t("fields.employeeId"),
    },
    {
      accessorKey: "username",
      header: t("fields.username"),
    },
    {
      accessorKey: "email",
      header: t("fields.email"),
      cell: ({ getValue }) => {
        const val = getValue<string | null>();
        return val ?? "-";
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

export { useUserAccountColumns };
