import type { TFunction } from "i18next";
import { z } from "zod";

export interface CreateBrandFormValues {
  code: string;
  name: string;
}

export const createBrandSchema = (t: TFunction) =>
  z.object({
    code: z
      .string()
      .min(1, t("validation.required", { field: t("fields.brandCode") })),
    name: z
      .string()
      .min(1, t("validation.required", { field: t("fields.brandName") })),
  });
