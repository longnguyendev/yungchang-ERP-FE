import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import type { CreateProductSpecFormValues } from "../schemas/createProductSpec.schema";

const numberField = (v: string) => (v === "" ? undefined : Number(v));

function ProductSpecFormFields({ isEdit = false }: { isEdit?: boolean }) {
  const { t } = useTranslation();

  const {
    register,
    formState: { errors },
  } = useFormContext<CreateProductSpecFormValues>();

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="code">{t("fields.code")}</Label>
        <Input
          id="code"
          placeholder={t("admin.productSpec.codePlaceholder")}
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="width">{t("fields.width")}</Label>
          <Input
            id="width"
            type="number"
            step="0.01"
            placeholder="0"
            {...register("width", { setValueAs: numberField })}
          />
          {errors.width && (
            <p className="text-sm text-destructive">{errors.width.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="height">{t("fields.height")}</Label>
          <Input
            id="height"
            type="number"
            step="0.01"
            placeholder="0"
            {...register("height", { setValueAs: numberField })}
          />
          {errors.height && (
            <p className="text-sm text-destructive">{errors.height.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="area">{t("fields.area")}</Label>
          <Input
            id="area"
            type="number"
            step="0.01"
            placeholder="0"
            {...register("area", { setValueAs: numberField })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="pik">{t("fields.pik")}</Label>
          <Input
            id="pik"
            type="number"
            placeholder="0"
            {...register("pik", { setValueAs: numberField })}
          />
          {errors.pik && (
            <p className="text-sm text-destructive">{errors.pik.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="shape">{t("fields.shape")}</Label>
        <Input
          id="shape"
          placeholder={t("admin.productSpec.shapePlaceholder")}
          {...register("shape")}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">{t("fields.description")}</Label>
        <Input
          id="description"
          placeholder={t("admin.productSpec.descriptionPlaceholder")}
          {...register("description")}
        />
      </div>
    </>
  );
}

export { ProductSpecFormFields };
