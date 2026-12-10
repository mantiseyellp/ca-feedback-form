"use client";

import { cn } from "@/lib/utils";

export function QuestionHeader({
  number,
  prompt,
  helper,
  className,
}: {
  number?: string;
  prompt: string;
  helper?: string;
  className?: string;
}) {
  return (
    <div className={cn("w-full max-w-[901px]", className)}>
      {number ? (
        <p className="ca-eyebrow mb-2 md:mb-3">Question {number}</p>
      ) : (
        <p className="ca-eyebrow mb-2 md:mb-3">Your details</p>
      )}
      <h2 className="ca-question-title">{prompt}</h2>
      {helper ? (
        <p className="mt-2 text-sm md:text-base font-light text-ca-ink/50">
          {helper}
        </p>
      ) : null}
    </div>
  );
}
