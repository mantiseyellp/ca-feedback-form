"use client";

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
  const waveTexture = {
    backgroundImage: `url(${assetPath("/images/wave-texture-light.jpg")})`,
  };
  const navigation = (
    <StepNavigation
      onPrev={onPrev}
      onNext={onNext}
      canGoPrev={canGoPrev}
      canGoNext={canGoNext}
    />
  );

  return (
    <>
      {/* Same bleed as the welcome screen: fixed past 100dvh so Safari's
          top and bottom bands use the canvas instead of white. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-dvh w-full bg-ca-canvas md:hidden"
        style={{ height: "100lvh" }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-dvh w-full bg-cover bg-center opacity-[0.04] md:hidden"
        style={{ ...waveTexture, height: "100lvh" }}
      />
      <section className="no-scroll relative z-10 h-dvh overflow-x-hidden overflow-y-auto bg-ca-canvas text-ca-ink md:overflow-hidden">
      {/* Desktop fills the window. Mobile uses the scrolling column below so the footer stays covered. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 hidden bg-cover bg-center opacity-[0.04] md:block"
        style={waveTexture}
      />
      {/*
        Mobile screen inset tried at 20px:
        px-[20px] pb-[max(20px,env(safe-area-inset-bottom))] pt-[max(20px,env(safe-area-inset-top))]
      */}
      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1440px] flex-col px-4 pb-[max(--spacing(4),env(safe-area-inset-bottom))] pt-[max(--spacing(4),env(safe-area-inset-top))] md:h-full md:px-[100px] md:pb-17 md:pt-17">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center opacity-[0.04] md:hidden"
          style={waveTexture}
        />
        {/* Mobile only: bar above the section title. Desktop bar stays under the title. */}
        <div className="mb-6 w-full shrink-0 md:hidden">
          <Progress value={progress} />
        </div>

        <div className="relative shrink-0">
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
          <div className="mt-5 hidden w-full md:block md:pr-52">
            <Progress value={progress} />
          </div>
        </div>

        {/* Mobile: the whole column scrolls. Desktop keeps the question area in the viewport. */}
        <div className="flex w-full flex-1 flex-col md:min-h-0 md:overflow-y-auto">
          {/*
            Mobile questions were vertically centered in the leftover space:
            flex w-full flex-1 flex-col items-center justify-center gap-12 py-6 md:min-h-full md:gap-0 md:py-16
            Then a 32px gap under the section header:
            flex w-full flex-1 flex-col items-center justify-start gap-12 pt-8 pb-6 md:min-h-full md:justify-center md:gap-0 md:py-16
            Up/down buttons used to sit with the question:
            <div className="flex w-full flex-1 flex-col items-center justify-start gap-12 pt-12 pb-6 md:min-h-full md:justify-center md:gap-0 md:py-16">
              <div className="w-full px-6 md:px-0">{children}</div>
              <div className="md:hidden">{navigation}</div>
            </div>
          */}
          <div className="flex w-full flex-1 flex-col items-center justify-start pt-12 md:min-h-full md:justify-center md:py-16">
            {/* Shell is 16px. Extra 24px here makes the question block 40px on mobile. */}
            {/* Shell is 20px. Extra 24px here makes the question block 44px on mobile. */}
            <div className="w-full px-6 md:px-0">{children}</div>
          </div>
          {/* Mobile only: buttons sit near Contact us, with 48px still between them. */}
          <div className="flex shrink-0 justify-center pt-8 pb-12 md:hidden">
            {navigation}
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-center md:gap-14">
          <div className="hidden md:block">{navigation}</div>
          <SupportFooter theme="light" />
        </div>
      </div>
    </section>
    </>
  );
}
