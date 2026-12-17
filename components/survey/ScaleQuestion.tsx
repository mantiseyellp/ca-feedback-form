"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

export function ScaleQuestion({
  value,
  onChange,
  min = 1,
  max = 10,
  lowLabel,
  highLabel,
  itemClassName,
  error,
}: {
  value?: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  lowLabel?: string;
  highLabel?: string;
  itemClassName?: string;
  error?: string;
}) {
  const values = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  const isNps = max - min >= 9;

  return (
    <div className="@container flex w-full max-w-240 flex-col items-start gap-4">
    <div className="flex w-full flex-col items-start gap-3">
      <div className="flex w-full flex-col items-start justify-start gap-2 md:flex-row md:items-center">
        {lowLabel ? (
          <span
            className={cn(
              "hidden text-sm font-light text-ca-ink/50 whitespace-nowrap",
              // Ten numbers plus these labels need about 900px. Narrower than that,
              // the labels sit under the numbers, same as on a phone.
              isNps ? "@min-[900px]:block" : "md:block",
            )}
          >
            {lowLabel}
          </span>
        ) : null}
        <ToggleGroup
          type="single"
          value={value ? String(value) : ""}
          onValueChange={(next) => {
            if (next) onChange(Number(next));
          }}
          className={cn(
            "justify-start",
            isNps
              ? "inline-grid grid-cols-5 md:flex md:w-auto md:flex-wrap"
              : "flex flex-wrap",
          )}
        >
          {values.map((item) => (
            <ToggleGroupItem
              key={item}
              value={String(item)}
              className={itemClassName}
            >
              {item}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        {highLabel ? (
          <span
            className={cn(
              "hidden text-sm font-light text-ca-ink/50 whitespace-nowrap",
              isNps ? "@min-[900px]:block" : "md:block",
            )}
          >
            {highLabel}
          </span>
        ) : null}
      </div>
      {lowLabel || highLabel ? (
        <div
          className={cn(
            "flex flex-col items-start",
            isNps ? "@min-[900px]:hidden" : "md:hidden",
          )}
        >
          {lowLabel ? (
            <span className="text-sm font-light text-ca-ink/50 md:text-base">
              {min} → {lowLabel}
            </span>
          ) : null}
          {highLabel ? (
            <span className="text-sm font-light text-ca-ink/50 md:text-base">
              {max} → {highLabel}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
