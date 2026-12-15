"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ChoiceKey, choiceGridColumns, optionLetter } from "@/components/survey/ChoiceKey";
import { cn } from "@/lib/utils";

export function SingleSelectQuestion({
  value,
  onChange,
  onReselect,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  onReselect?: () => void;
  options: readonly string[];
}) {
  return (
    <RadioGroup
      value={value}
      onValueChange={onChange}
      className={cn(
        "grid w-full max-w-[960px] gap-3",
        choiceGridColumns(options.length),
      )}
    >
      {options.map((option, index) => {
        const letter = optionLetter(index);
        const selected = value === option;
        return (
          <RadioGroupItem
            key={option}
            value={option}
            aria-keyshortcuts={letter}
            onClick={() => {
              if (selected) onReselect?.();
            }}
            className="w-full justify-start px-11 text-left md:justify-center md:px-14 md:text-center"
          >
            <ChoiceKey letter={letter} selected={selected} />
            {option}
          </RadioGroupItem>
        );
      })}
    </RadioGroup>
  );
}
