"use client";

import { ChevronDown, ChevronUp } from "lucide-react";

import { Button } from "@/components/ui/button";

export function StepNavigation({
  onPrev,
  onNext,
  canGoPrev,
  canGoNext,
}: {
  onPrev: () => void;
  onNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
}) {
  return (
    <div className="flex items-center justify-center gap-2">
      <Button
        type="button"
        variant="caNav"
        size="caNav"
        onClick={onPrev}
        disabled={!canGoPrev}
        aria-label="Previous question"
        className={!canGoPrev ? "opacity-20" : ""}
      >
        <ChevronUp className="size-5 md:size-6" />
      </Button>
      <Button
        type="button"
        variant="caNav"
        size="caNav"
        onClick={onNext}
        disabled={!canGoNext}
        aria-label="Next question"
        className={!canGoNext ? "opacity-20" : ""}
      >
        <ChevronDown className="size-5 md:size-6" />
      </Button>
    </div>
  );
}
