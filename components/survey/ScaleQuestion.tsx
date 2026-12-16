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
}: {
  value?: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  lowLabel?: string;
  highLabel?: string;
  itemClassName?: string;
}) {
  const values = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  const isNps = max - min >= 9;

  return (
    <div
      className={cn(
        "@container flex w-full max-w-240 flex-col gap-3",
        isNps ? "items-start" : "items-center",
      )}
    >
      <div
        className={cn(
          "flex w-full gap-2 flex-col md:flex-row",
          isNps
            ? "items-start justify-start md:items-center"
            : "items-center justify-center",
        )}
      >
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
            isNps
              ? "inline-grid grid-cols-5 justify-start md:flex md:w-auto md:flex-wrap md:justify-start"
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
            "flex w-full justify-between gap-4",
            isNps ? "@min-[900px]:hidden" : "md:hidden",
          )}
        >
          {lowLabel ? (
            <span className="text-xs font-light text-ca-ink/50">{lowLabel}</span>
          ) : null}
          {highLabel ? (
            <span className="text-xs font-light text-ca-ink/50">{highLabel}</span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
