import { z } from 'zod';
import type { TFunction } from 'i18next';

export type CreateEmployeeGroupFormValues = {
  code: string;
  name: string;
};

export const createEmployeeGroupSchema = (t: TFunction) =>
  z.object({
    code: z
      .string()
      .min(1, t('validation.required', { field: t('fields.employeeGroupCode') })),
    name: z
      .string()
      .min(1, t('validation.required', { field: t('fields.employeeGroupName') })),
  });
