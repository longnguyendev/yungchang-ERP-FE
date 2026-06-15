import { useEffect } from "react";
import {
  type FieldValues,
  type UseFormReturn,
  FormProvider,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  DialogRoot,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

interface FormDialogProps<TFieldValues extends FieldValues> {
  title: string;
  description?: string;
  form: UseFormReturn<TFieldValues>;
  submitLabel: string;
  submittingLabel: string;
  isSubmitting: boolean;
  onSubmit: (values: TFieldValues) => void;
  onSuccess?: () => void;
  children: React.ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultValues?: Partial<TFieldValues>;
}

function FormDialog<TFieldValues extends FieldValues>({
  title,
  description,
  form,
  submitLabel,
  submittingLabel,
  isSubmitting,
  onSubmit,
  children,
  open,
  onOpenChange,
  defaultValues,
}: FormDialogProps<TFieldValues>) {
  // Apply defaultValues when dialog opens (after children are mounted)
  useEffect(() => {
    if (open && defaultValues) {
      form.reset(defaultValues as TFieldValues);
    } else if (open) {
      form.reset();
    }
  }, [open, defaultValues, form]);

  return (
    <DialogRoot open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <DialogClose />

        <FormProvider {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-4 space-y-6"
          >
            {children}

            <DialogFooter>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? submittingLabel : submitLabel}
              </Button>
            </DialogFooter>
          </form>
        </FormProvider>
      </DialogContent>
    </DialogRoot>
  );
}

export { FormDialog };
export type { FormDialogProps };
