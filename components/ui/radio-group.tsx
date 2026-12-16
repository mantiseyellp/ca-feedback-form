"use client";

import * as React from "react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";

import { choiceTileFrame } from "@/components/survey/ChoiceLabel";
import { cn } from "@/lib/utils";

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  );
}

function RadioGroupItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "relative flex items-center rounded-lg px-5 md:px-9 py-3 leading-[1.15] font-normal whitespace-normal outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ca-teal/40 disabled:cursor-not-allowed disabled:opacity-50",
        // Long labels grew the tile. Size is fixed now; the label font clamps to fit.
        // "min-h-[50px] md:min-h-[55px] text-base md:text-2xl",
        choiceTileFrame,
        "bg-ca-option-bg border border-ca-option-border text-[#1F1F1F]/50 hover:border-ca-teal/60",
        "data-[state=checked]:border-ca-teal data-[state=checked]:bg-ca-option-bg data-[state=checked]:text-[#1F1F1F]/50",
        className,
      )}
      {...props}
    >
      {children}
    </RadioGroupPrimitive.Item>
  );
}

export { RadioGroup, RadioGroupItem };
