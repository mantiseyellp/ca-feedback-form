"use client";

import * as React from "react";
import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";

function useIsMac() {
  return React.useSyncExternalStore(
    () => () => {},
    () =>
      /Mac|iPhone|iPad/.test(navigator.platform) ||
      navigator.userAgent.includes("Mac"),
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
  actionLabel = "Ok",
  isSubmitting = false,
  error,
  multiline = false,
}: {
  value: string;
  onChange: (value: string) => void;
  onAction: () => void;
  placeholder?: string;
  actionLabel?: "Ok" | "Submit";
  isSubmitting?: boolean;
  error?: string;
  multiline?: boolean;
}) {
  const isMac = useIsMac();
  const areaRef = React.useRef<HTMLTextAreaElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const grow = React.useCallback(() => {
    const area = areaRef.current;
    if (!area) return;
    area.style.height = "auto";
    area.style.height = `${area.scrollHeight}px`;
  }, []);

  React.useLayoutEffect(() => {
    if (multiline) grow();
  }, [grow, multiline, value]);

  React.useEffect(() => {
    (multiline ? areaRef.current : inputRef.current)?.focus();
  }, [multiline]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
    if (multiline && event.shiftKey) return;

    // Last question: Enter does nothing. Shift+Enter already broke the line above.
    // Ctrl/Cmd+Enter submits.
    if (actionLabel === "Submit") {
      event.preventDefault();
      if (
        event.repeat ||
        event.altKey ||
        !(event.metaKey || event.ctrlKey) ||
        isSubmitting
      ) {
        return;
      }
      onAction();
      return;
    }

    event.preventDefault();
    onAction();
  };

  return (
    <div className="flex w-full max-w-[901px] flex-col items-start gap-4">
      {multiline ? (
        <textarea
          ref={areaRef}
          value={value}
          rows={1}
          placeholder={placeholder}
          disabled={isSubmitting}
          aria-invalid={Boolean(error)}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          className="ca-underline-input resize-none overflow-hidden"
        />
      ) : (
        <Input
          ref={inputRef}
          variant="underline"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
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
          onKeyDown={(event) => {
            if (actionLabel !== "Submit" || event.key !== "Enter") return;
            event.preventDefault();
            if (
              event.repeat ||
              event.altKey ||
              event.shiftKey ||
              !(event.metaKey || event.ctrlKey) ||
              isSubmitting
            ) {
              return;
            }
            onAction();
          }}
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
        {actionLabel === "Submit" ? (
          <p className="hidden items-center gap-x-1.5 text-xs font-light text-ca-ink/50 md:flex md:text-sm">
            <span>press</span>
            <ShortcutKey>{isMac ? "⌘" : "Ctrl"}</ShortcutKey>
            <span>+</span>
            <ShortcutKey>Enter</ShortcutKey>
            <span>to submit</span>
          </p>
        ) : null}
      </div>
    </div>
  );
}
