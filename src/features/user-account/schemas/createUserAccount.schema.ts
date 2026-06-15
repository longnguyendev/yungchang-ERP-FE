import { z } from "zod";
import type { TFunction } from "i18next";

export type CreateUserAccountFormValues = {
  employeeId: string;
  username: string;
  email?: string;
  password?: string;
  isActive?: boolean;
};

export const createUserAccountSchema = (t: TFunction) =>
  z.object({
    employeeId: z
      .string()
      .min(1, t("validation.required", { field: t("fields.employeeId") })),
    username: z
      .string()
      .min(1, t("validation.required", { field: t("fields.username") })),
    email: z
      .string()
      .email(t("validation.invalidEmail"))
      .optional()
      .or(z.literal("")),
    password: z
      .string()
      .optional()
      .or(z.literal("")),
    isActive: z.boolean().optional(),
  });
