import { z } from 'zod';
import type { TFunction } from 'i18next';

export type CreateEmployeeFormValues = {
  id: string;
  firstName: string;
  lastName: string;
  employeeGroupId: number;
  isActive: boolean;
};

export const createEmployeeSchema = (t: TFunction) =>
  z.object({
    id: z
      .string()
      .min(1, t('validation.required', { field: t('fields.employeeId') })),
    firstName: z
      .string()
      .min(1, t('validation.required', { field: t('fields.firstName') })),
    lastName: z
      .string()
      .min(1, t('validation.required', { field: t('fields.lastName') })),
    employeeGroupId: z
      .number({ message: t('validation.required', { field: t('fields.employeeGroup') }) })
      .min(1, t('validation.required', { field: t('fields.employeeGroup') })),
    isActive: z.boolean(),
  });
