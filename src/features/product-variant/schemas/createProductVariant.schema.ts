import { z } from "zod";
import type { TFunction } from "i18next";

export type CreateProductVariantFormValues = {
  code: string;
  productSpecificationId: number;
  description?: string;
};

export const createProductVariantSchema = (t: TFunction) =>
  z.object({
    code: z
      .string()
      .min(1, t("validation.required", { field: t("fields.code") })),
    productSpecificationId: z.number({
      message: t("validation.required", {
        field: t("fields.productSpecification"),
      }),
    }),
    description: z.string().optional(),
  });
