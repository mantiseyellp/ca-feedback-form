"use client";

import Image from "next/image";

import { Progress } from "@/components/ui/progress";
import { SectionChevronIcon } from "@/components/survey/SectionChevronIcon";
import { StepNavigation } from "@/components/survey/StepNavigation";
import { SupportFooter } from "@/components/survey/SupportFooter";
import { SECTIONS } from "@/lib/survey-config";
import { assetPath } from "@/lib/utils";

export function SurveyShell({
  children,
  sectionIndex,
  progress,
  onPrev,
  onNext,
  canGoPrev,
  canGoNext,
}: {
  children: React.ReactNode;
  sectionIndex: number;
  progress: number;
  onPrev: () => void;
  onNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
}) {
  const currentSection = SECTIONS[sectionIndex];

  return (
    <section className="relative min-h-dvh overflow-hidden bg-ca-canvas text-ca-ink">
      <Image
        src={assetPath("/images/wave-texture-light.jpg")}
        alt=""
        fill
        className="pointer-events-none z-0 object-cover opacity-[0.04]"
        priority
      />

      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col px-4 pb-[max(--spacing(5),env(safe-area-inset-bottom))] pt-[max(--spacing(4),env(safe-area-inset-top))] md:px-37 md:pb-17 md:pt-17">
        <div className="relative">
          <img
            src={assetPath("/images/ca-logo-light-bg.svg")}
            alt="Client Associates"
            width={161}
            height={154}
            className="pointer-events-none absolute right-0 top-0 z-10 hidden h-[154px] w-auto md:block"
          />

          <header className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-center text-base font-semibold md:text-[26px]">
              <span>{currentSection.title}</span>
              <SectionChevronIcon className="size-[18px] md:size-[21px] shrink-0" />
            </div>
            <p className="ca-eyebrow mt-1">
              Section {String(sectionIndex + 1).padStart(2, "0")}/
              {String(SECTIONS.length).padStart(2, "0")}
            </p>
          </header>

          {/* pr-52 = logo (~161px / 40) + gap-12 (~48px) so the bar stops short of the logo */}
          <div className="mt-4 w-full md:mt-5 md:pr-52">
            <Progress value={progress} />
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center py-10 md:py-16">
          {children}
        </div>

        <div className="mt-auto flex flex-col items-center gap-30 pb-2 md:gap-14">
          <StepNavigation
            onPrev={onPrev}
            onNext={onNext}
            canGoPrev={canGoPrev}
            canGoNext={canGoNext}
          />
          <SupportFooter theme="light" />
        </div>
      </div>
    </section>
  );
}
