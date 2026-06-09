import { GraphqlErrorCustomParams } from "@/types";
import { ParseKeys } from "i18next";

export function translateError(error: GraphqlErrorCustomParams) {
  const i18nKey = error.extensions.originalError.i18nKey as ParseKeys;
  const params = error.extensions.originalError.params;
  return {
    i18nKey,
    params,
  };
}
