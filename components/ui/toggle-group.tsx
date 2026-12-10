"use client";

import * as React from "react";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

function ToggleGroup({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      className={cn("flex items-center justify-center gap-2 flex-wrap", className)}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Root>
  );
}

function ToggleGroupItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(
        "inline-flex items-center justify-center size-12 md:size-15 rounded-lg bg-[#cacaca]/30 border border-[#1f1f1f]/20 text-[#1F1F1F]/50 text-base md:text-2xl md:leading-normal font-normal transition-colors outline-none hover:border-ca-teal/60 focus-visible:ring-[3px] focus-visible:ring-ca-teal/40 data-[state=on]:bg-ca-teal data-[state=on]:text-white data-[state=on]:border-ca-teal disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
}

export { ToggleGroup, ToggleGroupItem };
