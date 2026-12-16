import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

export function optionLetter(index: number) {
  return String.fromCharCode(65 + index);
}

export function choiceGridColumns(count: number) {
  if (count <= 3) return "grid-cols-1 md:grid-cols-3";
  if (count <= 4) return "grid-cols-1 md:grid-cols-2";
  return "grid-cols-1 md:grid-cols-3";
}

export function ChoiceKey({
  letter,
  selected,
}: {
  letter: string;
  selected: boolean;
}) {
  return (
    <Kbd
      aria-hidden
      className={cn(
        // Key sat in the vertical middle of the whole tile:
        // "absolute top-1/2 left-2.5 h-6 min-w-6 -translate-y-1/2 rounded-[4px] border px-0 font-inter text-xs font-medium shadow-none md:left-3 md:h-7 md:min-w-7 md:text-sm",
        "h-6 min-w-6 shrink-0 rounded-[4px] border px-0 font-inter text-xs font-medium shadow-none md:h-7 md:min-w-7 md:text-sm",
        selected
          ? "border-ca-teal bg-ca-teal !text-white"
          : "border-ca-option-border bg-white !text-ca-ink/50",
      )}
    >
      {letter}
    </Kbd>
  );
}
