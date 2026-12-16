import { cn } from "@/lib/utils";

export const choiceTileFrame = "h-[64px]";

/** 16px on mobile, 24px on desktop. leading-normal is 1.5, so the line is 24px and 36px. */
export const choiceLabelDefault =
  "min-w-0 flex-1 text-left text-base leading-normal md:text-2xl";

export function ChoiceLabel({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <span className={cn(choiceLabelDefault, className)}>{children}</span>
  );
}
