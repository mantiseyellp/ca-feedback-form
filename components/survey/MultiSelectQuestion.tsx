"use client";

import { ChoiceLabel, choiceTileFrame } from "@/components/survey/ChoiceLabel";
import { ChoiceKey, choiceGridColumns, optionLetter } from "@/components/survey/ChoiceKey";
import { Button } from "@/components/ui/button";
import { optionClassName, optionLabel, type SurveyOption } from "@/lib/survey-config";
import { cn } from "@/lib/utils";

export function MultiSelectQuestion({
  value,
  onChange,
  options,
  exclusiveOption,
  onAction,
  error,
}: {
  value: readonly string[];
  onChange: (value: string[]) => void;
  options: readonly SurveyOption[];
  exclusiveOption?: string;
  onAction: () => void;
  error?: string;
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
    <div className="flex w-full max-w-[960px] flex-col items-start gap-4">
      <div
        role="group"
        className={cn("grid w-full gap-3", choiceGridColumns(options.length))}
      >
        {options.map((option, index) => {
          const label = optionLabel(option);
          const selected = value.includes(label);
          const letter = optionLetter(index);
          return (
            <button
              key={label}
              type="button"
              role="checkbox"
              aria-checked={selected}
              aria-keyshortcuts={letter}
              onClick={() => toggle(label)}
              className={cn(
                "relative flex w-full items-center rounded-lg py-3 leading-[1.15] font-normal whitespace-normal outline-none transition-colors",
                // Long labels grew the tile. Size is fixed now; the label font clamps to fit.
                // "min-h-[50px] md:min-h-[55px] text-base md:text-2xl",
                choiceTileFrame,
                // "justify-start px-11 text-left md:justify-center md:px-14 md:text-center",
                "justify-start px-2.5 text-left md:px-3",
                "focus-visible:ring-[3px] focus-visible:ring-ca-teal/40",
                selected
                  ? "border border-ca-teal bg-ca-option-bg text-[#1F1F1F]/50"
                  : "border border-ca-option-border bg-ca-option-bg text-[#1F1F1F]/50 hover:border-ca-teal/60",
              )}
            >
              {/* Key stayed with the first line when the label wrapped:
              <span className="flex min-w-0 flex-1 items-start gap-2">
                <span className="flex h-[1lh] shrink-0 items-center">
                  <ChoiceKey letter={letter} selected={selected} />
                </span>
                <span className="min-w-0 text-left">{option}</span>
              </span>
              */}
              <span className="flex min-w-0 flex-1 items-center gap-2">
                <ChoiceKey letter={letter} selected={selected} />
                {/* <span className="min-w-0 text-left">{option}</span> */}
                <ChoiceLabel className={optionClassName(option)}>{label}</ChoiceLabel>
              </span>
            </button>
          );
        })}
      </div>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <Button
        type="button"
        variant="caPrimary"
        size="caCta"
        data-survey-ok=""
        onClick={onAction}
      >
        Ok
      </Button>
    </div>
  );
}
