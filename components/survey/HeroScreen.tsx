"use client";

import Image from "next/image";

import { Button } from "@/components/ui/button";
import { SupportFooter } from "@/components/survey/SupportFooter";
import { assetPath } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function HeroScreen({
  title,
  paragraphs,
  ctaLabel,
  onCta,
  ctaHref,
  showSuccessIcon = false,
}: {
  title: string;
  paragraphs: string[];
  ctaLabel: string;
  onCta?: () => void;
  ctaHref?: string;
  showSuccessIcon?: boolean;
}) {
  return (
    <section className="ca-hero-bg relative min-h-dvh overflow-hidden text-ca-hero-text">
      <Image
        src={assetPath("/images/survey-feedback-form-bg-mobile.jpg")}
        alt=""
        fill
        priority
        className="pointer-events-none z-0 object-cover md:hidden"
      />
      <Image
        src={assetPath("/images/survey-feedback-form-bg-desktop.jpg")}
        alt=""
        fill
        priority
        className="pointer-events-none z-0 hidden object-cover md:block"
      />

      {/*
        Figma desktop (1:467): logo y≈131, contact ≈80px from bottom.
        Figma mobile (1:617): logo ≈70px below status bar, contact ≈12–15px above home area.
        Three-row flex keeps logo/footer pinned and centers content in the space between.
      */}
      <div className="relative z-10 flex min-h-dvh flex-col items-center px-6 pt-16 pb-4 md:pt-32 md:pb-20">
        <div className="shrink-0">
          <img
            src={assetPath("/images/ca-logo-dark-bg.svg")}
            alt="Client Associates"
            width={161}
            height={154}
            className="h-[84px] w-auto md:h-[154px]"
          />
        </div>

        <div className="flex w-full flex-1 flex-col items-center justify-center py-6 md:py-8">
          <div className="mx-auto flex w-full max-w-[1029px] flex-col items-center text-center">
            <h1 className="ca-hero-title">{title}</h1>

            {showSuccessIcon ? (
              <img
                src={assetPath("/images/thank-you-check.svg")}
                alt=""
                width={124}
                height={124}
                className="mt-10 size-[46px] md:mt-16 md:size-[124px]"
              />
            ) : null}

            <div
              className={cn(
                "mt-8 max-w-[1029px] space-y-4 text-[16px] leading-[1.4] font-normal text-ca-hero-text/90 md:mt-8 md:text-[24px] md:leading-[1.45] md:font-light",
                showSuccessIcon && "max-w-[429px] font-semibold md:font-light mt-2 md:mt-7",
              )}
            >
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {ctaHref ? (
              <Button
                asChild
                variant="caPrimary"
                size="caCta"
                className="mt-10 px-6 py-3 text-sm md:mt-16 md:px-9 md:py-3 md:text-2xl"
              >
                <a href={ctaHref}>{ctaLabel}</a>
              </Button>
            ) : (
              <Button
                type="button"
                variant="caPrimary"
                size="caCta"
                className="mt-10 px-6 py-3 text-sm md:mt-16 md:px-9 md:py-3 md:text-2xl"
                onClick={onCta}
              >
                {ctaLabel}
              </Button>
            )}
          </div>
        </div>

        <SupportFooter theme="dark" className="shrink-0" />
      </div>
    </section>
  );
}
