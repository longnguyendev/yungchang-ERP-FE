import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useProductSpecsQuery } from "@/generated";

import type { CreateProductVariantFormValues } from "../schemas/createProductVariant.schema";

function ProductVariantFormFields({
  isEdit = false,
  hideSpecSelect = false,
}: {
  isEdit?: boolean;
  hideSpecSelect?: boolean;
}) {
  const { t } = useTranslation();

  const {
    register,
    formState: { errors },
  } = useFormContext<CreateProductVariantFormValues>();

  const { data: specsData, isLoading: specsLoading } = useProductSpecsQuery();
  const specs = specsData?.productSpecifications.nodes ?? [];

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="code">{t("fields.code")}</Label>
        <Input
          id="code"
          placeholder={t("admin.productVariant.codePlaceholder")}
          disabled={isEdit}
          autoFocus={!isEdit}
          {...register("code")}
        />
        {isEdit && (
          <p className="text-xs text-muted-foreground">
            {t("common.cannotChange")}
          </p>
        )}
        {errors.code && (
          <p className="text-sm text-destructive">{errors.code.message}</p>
        )}
      </div>

      {!hideSpecSelect && (
        <div className="space-y-2">
          <Label htmlFor="productSpecificationId">
            {t("fields.productSpecification")}
          </Label>
          <select
            id="productSpecificationId"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={specsLoading}
            {...register("productSpecificationId", { valueAsNumber: true })}
          >
            <option value="">
              {specsLoading
                ? "..."
                : `-- ${t("fields.productSpecification")} --`}
            </option>
            {specs.map((spec) => (
              <option key={spec.id} value={spec.id}>
                {spec.code}
              </option>
            ))}
          </select>
          {errors.productSpecificationId && (
            <p className="text-sm text-destructive">
              {errors.productSpecificationId.message}
            </p>
          )}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="description">{t("fields.description")}</Label>
        <Input
          id="description"
          placeholder={t("admin.productVariant.descriptionPlaceholder")}
          {...register("description")}
        />
      </div>
    </>
  );
}

export { ProductVariantFormFields };

/**
 * Variant of ProductVariantFormFields for use inside ProductSpecDetailPage —
 * hides the product-specification selector since it's derived from the URL.
 */
export function ProductVariantFormFieldsForSpec({
  isEdit = false,
}: {
  isEdit?: boolean;
}) {
  return <ProductVariantFormFields isEdit={isEdit} hideSpecSelect />;
}
