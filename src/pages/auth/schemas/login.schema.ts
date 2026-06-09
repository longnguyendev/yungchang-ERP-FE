import { z } from 'zod';
import type { TFunction } from 'i18next';

export type LoginFormValues = {
  username: string;
  password: string;
};

export const createLoginSchema = (t: TFunction) =>
  z.object({
    username: z
      .string()
      .min(1, t('validation.required', { field: t('fields.username') })),
    password: z
      .string()
      .min(1, t('validation.required', { field: t('fields.password') })),
  });
