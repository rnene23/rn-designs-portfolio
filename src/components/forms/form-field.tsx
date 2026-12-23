import { CircleAlertIcon } from "lucide-react";
import * as React from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** Props FormField passes to its control (Input, Textarea, SelectTrigger). */
type FormFieldControlProps = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
  "aria-required"?: true;
};

type FormFieldProps = {
  label: React.ReactNode;
  /** Render the control, spreading the props: {(field) => <Input {...field} />} */
  children: (control: FormFieldControlProps) => React.ReactNode;
  /** Help text under the label, linked with aria-describedby. */
  description?: React.ReactNode;
  /** Error message; marks the control aria-invalid and links the message. */
  error?: React.ReactNode;
  /** Shows "(required)" after the label and sets aria-required. */
  required?: boolean;
  /** Control id; generated with useId when omitted. */
  id?: string;
  className?: string;
};

/*
 * Label, control, help text and error message, wired together: the label
 * targets the control, and the description and error are referenced by
 * aria-describedby. Required fields are marked in text, not colour only;
 * errors pair the destructive colour with an icon and a message. Field
 * state and validation belong to the form (EP-05); FormField only presents
 * it. Server-compatible (no client state).
 */
function FormField({
  label,
  children,
  description,
  error,
  required = false,
  id: idProp,
  className,
}: FormFieldProps) {
  const generatedId = React.useId();
  const id = idProp ?? generatedId;
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div
      data-slot="form-field"
      data-invalid={error ? "" : undefined}
      className={cn("flex min-w-0 flex-col gap-2", className)}
    >
      <Label htmlFor={id}>
        {label}
        {required && (
          <span className="font-normal text-muted-foreground">(required)</span>
        )}
      </Label>
      {description && (
        <p id={descriptionId} className="text-caption text-muted-foreground">
          {description}
        </p>
      )}
      {children({
        id,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : undefined,
        "aria-required": required ? true : undefined,
      })}
      {error && (
        <p id={errorId} className="flex items-start gap-1.5 text-caption text-destructive">
          <CircleAlertIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

export { FormField, type FormFieldControlProps, type FormFieldProps };
