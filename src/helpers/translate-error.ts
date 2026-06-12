import { GraphqlAppError } from "@/types";
import { ParseKeys } from "i18next";

export function translateError(error: GraphqlAppError) {
  const i18nKey = error.extensions.originalError?.i18nKey as ParseKeys;
  const params = error.extensions.originalError?.params;
  return {
    i18nKey,
    params,
  };
}
