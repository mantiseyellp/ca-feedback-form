"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

export function SingleSelectQuestion({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
}) {
  const columns =
    options.length <= 3
      ? "grid-cols-1 md:grid-cols-3"
      : options.length <= 4
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-3";

  return (
    <RadioGroup
      value={value}
      onValueChange={onChange}
      className={cn("grid w-full max-w-[960px] gap-3", columns)}
    >
      {options.map((option) => (
        <RadioGroupItem
          key={option}
          value={option}
          className="w-full text-left md:text-center"
        >
          {option}
        </RadioGroupItem>
      ))}
    </RadioGroup>
  );
}
