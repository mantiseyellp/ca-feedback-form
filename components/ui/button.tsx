"use client";

import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 aria-invalid:border-destructive cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        caPrimary:
          "bg-ca-teal text-white border border-white/20 rounded-[8px] hover:bg-ca-teal-hover font-semibold",
        caNav:
          "bg-ca-teal text-white rounded-[16px] disabled:opacity-20 hover:bg-ca-teal-hover",
        caOption:
          "ca-option-surface font-normal data-[state=on]:ca-option-selected data-[state=checked]:ca-option-selected",
        caTrigger:
          "ca-option-surface justify-between font-normal text-ca-ink",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        caCta:
          "h-auto px-1.5 py-1 text-[14px] leading-normal md:px-9 md:py-3 md:text-2xl md:leading-normal rounded-[8px]",
        caNav: "size-11 md:size-12 rounded-[16px]",
        caOption: "h-auto min-h-[50px] md:min-h-[55px] px-5 md:px-9 py-3",
        caTrigger:
          // Sides were wider than the 12px top and bottom (px-5 md:px-9 py-3).
          "h-auto min-h-[50px] w-full max-w-[440px] p-3 text-base md:text-2xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
