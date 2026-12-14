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
    <>
      {/*
        Fixed to the large viewport so mobile Safari paints this behind the
        status bar and down to the toolbar. 100dvh stops short of both.
        Desktop never renders this layer.
      */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-dvh w-full overflow-hidden md:hidden"
        style={{ height: "100lvh" }}
      >
        <img
          src={assetPath("/images/survey-feedback-form-wave.jpg")}
          alt=""
          className="absolute top-1/2 left-1/2 h-[100vw] w-[100lvh] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90 object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-90 [background-image:linear-gradient(to_bottom,#040406_25.886%,#192b6d)]"
        />
      </div>
      <section className="ca-hero-bg relative z-10 min-h-dvh overflow-hidden text-ca-hero-text">
      <Image
        src={assetPath("/images/survey-feedback-form-bg-desktop.jpg")}
        alt=""
        fill
        priority
        className="pointer-events-none z-0 hidden object-cover md:block"
      />

      {/*
        Logo inset matches the Contact us inset: 16px on mobile, 68px on desktop.
        Three-row flex keeps logo and footer pinned and centers content between them.
        Welcome and thank you both use this shell.
        Mobile inset tried at 20px:
        px-[20px] pt-[max(20px,env(safe-area-inset-top))] pb-[max(20px,env(safe-area-inset-bottom))] md:px-6
      */}
      <div className="relative z-10 flex min-h-dvh flex-col items-center px-6 pt-[max(--spacing(4),env(safe-area-inset-top))] pb-[max(--spacing(4),env(safe-area-inset-bottom))] md:pt-17 md:pb-17">
        <div className="shrink-0">
          <img
            src={assetPath("/images/ca-logo-dark-bg.svg")}
            alt="Client Associates"
            width={161}
            height={154}
            className="h-[84.75px] w-[88.83px] md:h-[154px] md:w-auto"
          />
        </div>

        <div className="flex w-full flex-1 flex-col items-center justify-center py-6 md:py-8">
          <div className="mx-auto flex w-full max-w-257 flex-col items-center text-center">
            <h1
              className={cn(
                "ca-hero-title text-[32px] tracking-[-0.64px] md:text-[60px] md:tracking-[-0.02em]",
                showSuccessIcon &&
                  "mx-auto w-9/12 max-w-67 md:w-auto md:max-w-none",
              )}
            >
              {title}
            </h1>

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
                "mt-4 max-w-[1029px] space-y-4 text-[16px] leading-[1.4] font-normal text-ca-hero-text/90 md:mt-8 md:text-[24px] md:leading-[1.45] md:font-light",
                showSuccessIcon &&
                  "mx-auto w-9/12 max-w-[270px] font-semibold md:w-[400px] md:max-w-none md:font-light mt-2 md:mt-7",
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
                className={cn(
                  "w-[166px] px-6 py-3 text-sm leading-normal md:mt-16 md:w-[272px] md:px-9 md:py-3 md:text-2xl md:leading-normal",
                  showSuccessIcon ? "mt-10" : "mt-6",
                )}
              >
                <a href={ctaHref}>{ctaLabel}</a>
              </Button>
            ) : (
              <Button
                type="button"
                variant="caPrimary"
                size="caCta"
                className="mt-6 w-[166px] px-6 py-3 text-sm leading-normal md:mt-16 md:w-[272px] md:px-9 md:py-3 md:text-2xl md:leading-normal"
                onClick={onCta}
              >
                {ctaLabel}
              </Button>
            )}
          </div>
        </div>

        <SupportFooter
          theme="dark"
          className={cn("shrink-0", showSuccessIcon && "max-md:mt-auto")}
        />
      </div>
    </section>
    </>
  );
}
