import type { TFunction } from "i18next";
import { z } from "zod";

export interface CreateProductTypeFormValues {
  code: string;
  name: string;
}

export const createProductTypeSchema = (t: TFunction) =>
  z.object({
    code: z
      .string()
      .min(
        1,
        t("validation.required", { field: t("fields.productTypeCode") }),
      ),
    name: z
      .string()
      .min(
        1,
        t("validation.required", { field: t("fields.productTypeName") }),
      ),
  });
