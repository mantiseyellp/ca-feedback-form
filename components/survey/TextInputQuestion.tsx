"use client";

import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TextInputQuestion({
  value,
  onChange,
  onAction,
  placeholder = "Optional",
  actionLabel = "Ok",
  isSubmitting = false,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  onAction: () => void;
  placeholder?: string;
  actionLabel?: "Ok" | "Submit";
  isSubmitting?: boolean;
  error?: string;
}) {
  return (
    <div className="flex w-full max-w-[901px] flex-col items-start gap-4">
      <Input
        variant="underline"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            onAction();
          }
        }}
        aria-invalid={Boolean(error)}
        disabled={isSubmitting}
      />
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <Button
        type="button"
        variant="caPrimary"
        size="caCta"
        className="relative disabled:opacity-100"
        onClick={onAction}
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        aria-label={isSubmitting ? "Submitting" : actionLabel}
      >
        <span className={isSubmitting ? "invisible" : undefined}>
          {actionLabel}
        </span>
        {isSubmitting ? (
          <LoaderCircle className="absolute size-4 animate-spin md:size-6" />
        ) : null}
      </Button>
    </div>
  );
}
