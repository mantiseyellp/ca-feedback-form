"use client";

import * as React from "react";
import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";

function useIsMobile() {
  return React.useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(max-width: 767px)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(max-width: 767px)").matches,
    () => false,
  );
}

function ShortcutKey({ children }: { children: string }) {
  return (
    <Kbd className="h-5 min-w-5 border border-ca-option-border bg-transparent px-1 font-inter text-[11px] font-medium text-ca-ink/70 shadow-none md:text-xs">
      {children}
    </Kbd>
  );
}

export function TextInputQuestion({
  value,
  onChange,
  onAction,
  placeholder = "Type your answer here...",
  mobilePlaceholder,
  actionLabel = "Ok",
  isSubmitting = false,
  error,
  multiline = false,
}: {
  value: string;
  onChange: (value: string) => void;
  onAction: () => void;
  placeholder?: string;
  mobilePlaceholder?: string;
  actionLabel?: "Ok" | "Submit";
  isSubmitting?: boolean;
  error?: string;
  multiline?: boolean;
}) {
  const areaRef = React.useRef<HTMLTextAreaElement>(null);
  const isMobile = useIsMobile();
  const shownPlaceholder =
    mobilePlaceholder && isMobile ? mobilePlaceholder : placeholder;

  const grow = React.useCallback(() => {
    const area = areaRef.current;
    if (!area) return;
    area.style.height = "auto";
    area.style.height = `${area.scrollHeight}px`;
  }, []);

  React.useLayoutEffect(() => {
    if (multiline) grow();
  }, [grow, multiline, value]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
    // Shift+Enter keeps the line break on a long answer.
    if (multiline && event.shiftKey) return;

    event.preventDefault();
    if (event.repeat || event.altKey || isSubmitting) return;
    onAction();
  };

  return (
    <div className="flex w-full max-w-[901px] flex-col items-start gap-4">
      {multiline ? (
        <textarea
          ref={areaRef}
          value={value}
          rows={1}
          placeholder={shownPlaceholder}
          disabled={isSubmitting}
          aria-invalid={Boolean(error)}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          className="ca-underline-input resize-none overflow-hidden"
        />
      ) : (
        <Input
          variant="underline"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={shownPlaceholder}
          onKeyDown={onKeyDown}
          aria-invalid={Boolean(error)}
          disabled={isSubmitting}
        />
      )}
      {multiline ? (
        <p className="hidden flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-light text-ca-ink/50 md:flex md:text-sm">
          <span>press</span>
          <ShortcutKey>Shift</ShortcutKey>
          <span>+</span>
          <ShortcutKey>Enter</ShortcutKey>
          <span>to make a line break</span>
        </p>
      ) : null}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <div className="flex items-center gap-4">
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
    </div>
  );
}
