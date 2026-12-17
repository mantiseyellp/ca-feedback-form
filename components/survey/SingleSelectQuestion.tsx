"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ChoiceLabel } from "@/components/survey/ChoiceLabel";
import { ChoiceKey, choiceGridColumns, optionLetter } from "@/components/survey/ChoiceKey";
import { optionClassName, optionLabel, type SurveyOption } from "@/lib/survey-config";
import { cn } from "@/lib/utils";

export function SingleSelectQuestion({
  value,
  onChange,
  onReselect,
  options,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  onReselect?: () => void;
  options: readonly SurveyOption[];
  error?: string;
}) {
  return (
    <div className="flex w-full max-w-[960px] flex-col items-start gap-4">
    <RadioGroup
      value={value}
      onValueChange={onChange}
      className={cn("grid w-full gap-3", choiceGridColumns(options.length))}
    >
      {options.map((option, index) => {
        const label = optionLabel(option);
        const letter = optionLetter(index);
        const selected = value === label;
        return (
          <RadioGroupItem
            key={label}
            value={label}
            aria-keyshortcuts={letter}
            onClick={() => {
              if (selected) onReselect?.();
            }}
            className={cn(
              "w-full items-center",
              // "justify-start px-11 text-left md:justify-center md:px-14 md:text-center",
              "justify-start px-2.5 text-left md:px-3",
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
          </RadioGroupItem>
        );
      })}
    </RadioGroup>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
