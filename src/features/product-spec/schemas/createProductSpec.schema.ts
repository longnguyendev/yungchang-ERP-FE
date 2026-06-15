import { z } from "zod";
import type { TFunction } from "i18next";

export type CreateProductSpecFormValues = {
  code: string;
  area?: number;
  width: number;
  height: number;
  pik: number;
  shape?: string;
  description?: string;
};

export const createProductSpecSchema = (t: TFunction) =>
  z.object({
    code: z
      .string()
      .min(1, t("validation.required", { field: t("fields.code") })),
    area: z.number().optional(),
    width: z.number({
      message: t("validation.required", { field: t("fields.width") }),
    }),
    height: z.number({
      message: t("validation.required", { field: t("fields.height") }),
    }),
    pik: z.number({
      message: t("validation.required", { field: t("fields.pik") }),
    }),
    shape: z.string().optional(),
    description: z.string().optional(),
  });
