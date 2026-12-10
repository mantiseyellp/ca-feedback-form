"use client";

import { CONTACT_US_HREF } from "@/lib/survey-config";
import { cn } from "@/lib/utils";

export function SupportFooter({
  theme = "light",
  className,
}: {
  theme?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "ca-footer-text",
        theme === "dark" ? "text-[#cfcfcf]/50" : "text-ca-ink/50",
        className,
      )}
    >
      Facing issues?{" "}
      <a
        href={CONTACT_US_HREF}
        className="underline underline-offset-2 decoration-from-font transition-colors hover:text-ca-teal hover:decoration-ca-teal"
      >
        Contact us
      </a>{" "}
      anytime.
    </p>
  );
}
