"use client";

import { ChoiceKey, choiceGridColumns, optionLetter } from "@/components/survey/ChoiceKey";
import { cn } from "@/lib/utils";

export function MultiSelectQuestion({
  value,
  onChange,
  options,
  exclusiveOption,
}: {
  value: readonly string[];
  onChange: (value: string[]) => void;
  options: readonly string[];
  exclusiveOption?: string;
}) {
  const toggle = (option: string) => {
    if (exclusiveOption && option === exclusiveOption) {
      onChange(value.includes(exclusiveOption) ? [] : [exclusiveOption]);
      return;
    }

    const withoutExclusive = exclusiveOption
      ? value.filter((item) => item !== exclusiveOption)
      : [...value];

    onChange(
      withoutExclusive.includes(option)
        ? withoutExclusive.filter((item) => item !== option)
        : [...withoutExclusive, option],
    );
  };

  return (
    <div
      role="group"
      className={cn(
        "grid w-full max-w-[960px] gap-3",
        choiceGridColumns(options.length),
      )}
    >
      {options.map((option, index) => {
        const selected = value.includes(option);
        const letter = optionLetter(index);
        return (
          <button
            key={option}
            type="button"
            role="checkbox"
            aria-checked={selected}
            aria-keyshortcuts={letter}
            onClick={() => toggle(option)}
            className={cn(
              "relative flex min-h-[50px] w-full items-center justify-start rounded-lg px-11 py-3 text-left text-base leading-[1.15] font-normal whitespace-normal outline-none transition-colors md:min-h-[55px] md:justify-center md:px-14 md:text-center md:text-2xl",
              "focus-visible:ring-[3px] focus-visible:ring-ca-teal/40",
              selected
                ? "border border-ca-teal bg-ca-option-bg text-[#1F1F1F]/50"
                : "border border-ca-option-border bg-ca-option-bg text-[#1F1F1F]/50 hover:border-ca-teal/60",
            )}
          >
            <ChoiceKey letter={letter} selected={selected} />
            {option}
          </button>
        );
      })}
    </div>
  );
}
