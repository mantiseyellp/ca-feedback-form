"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";

import { HeroScreen } from "@/components/survey/HeroScreen";
import { QuestionHeader } from "@/components/survey/QuestionHeader";
import { ScaleQuestion } from "@/components/survey/ScaleQuestion";
import { SearchableDropdownQuestion } from "@/components/survey/SearchableDropdownQuestion";
import { SingleSelectQuestion } from "@/components/survey/SingleSelectQuestion";
import { SurveyShell } from "@/components/survey/SurveyShell";
import { TextInputQuestion } from "@/components/survey/TextInputQuestion";
import {
  QUESTIONS,
  THANK_YOU_COPY,
  WELCOME_COPY,
  WEBSITE_HREF,
  getProgressPercent,
  isQuestionAnswered,
  surveyDefaultValues,
  type SurveyValues,
} from "@/lib/survey-config";
import { submitSurvey } from "@/lib/submit-survey";
import {
  clearSurveyDraft,
  readSurveyDraft,
  writeSurveyDraft,
  type SurveyScreen,
} from "@/lib/survey-draft";

// type Screen = "welcome" | "survey" | "thankyou";

export function AnnualSurveyForm() {
  // In-memory only. A refresh always reopened the welcome screen at step 0.
  // const [screen, setScreen] = React.useState<Screen>("welcome");
  // const [step, setStep] = React.useState(0);
  const [screen, setScreen] = React.useState<SurveyScreen>("welcome");
  const [step, setStep] = React.useState(0);
  // Stays false until the sessionStorage draft is read, so the empty default is not saved over it.
  const [hasHydrated, setHasHydrated] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<SurveyValues>({
    defaultValues: surveyDefaultValues,
    mode: "onChange",
  });

  const watchedValues = useWatch({
    control: form.control,
    defaultValue: surveyDefaultValues,
  });
  const values = { ...surveyDefaultValues, ...watchedValues };
  const question = QUESTIONS[step];
  const isLastStep = step === QUESTIONS.length - 1;

  // Read the draft once the page is really open. A pasted URL is prerendered,
  // and sessionStorage during that prerender leaves the first paint stuck.
  React.useLayoutEffect(() => {
    let cancelled = false;

    const restore = () => {
      if (cancelled) return;
      const saved = readSurveyDraft();
      if (saved) {
        setScreen(saved.screen);
        setStep(saved.step);
        form.reset(saved.values);
      }
      setHasHydrated(true);
    };

    const page = document as Document & { prerendering?: boolean };
    if (page.prerendering) {
      document.addEventListener("prerenderingchange", restore, { once: true });
      return () => {
        cancelled = true;
        document.removeEventListener("prerenderingchange", restore);
      };
    }

    restore();
    return () => {
      cancelled = true;
    };
  }, [form]);

  React.useEffect(() => {
    const dark = screen !== "survey";
    const root = document.documentElement;
    root.classList.toggle("ca-chrome-dark", dark);
    root.classList.toggle("ca-chrome-light", !dark);

    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.media = "(max-width: 767px)";
    meta.content = dark ? "#070911" : "#fdfdfb";
  }, [screen]);

  React.useEffect(() => {
    if (!hasHydrated) return;

    if (screen === "thankyou") {
      clearSurveyDraft();
      // Previous behavior: keep thank-you so a refresh stays on the end screen.
      // writeSurveyDraft({
      //   screen: "thankyou",
      //   step: 0,
      //   values: surveyDefaultValues,
      // });
      return;
    }

    writeSurveyDraft({
      screen,
      step,
      values: form.getValues(),
    });
  }, [form, hasHydrated, screen, step, values]);

  const goToStep = React.useCallback((nextStep: number) => {
    setError(null);
    setStep(nextStep);
  }, []);

  const validateCurrent = React.useCallback(() => {
    if (!isQuestionAnswered(question, values)) {
      setError("Please complete this question before continuing.");
      return false;
    }
    setError(null);
    return true;
  }, [question, values]);

  const handleSubmit = React.useCallback(async () => {
    if (!validateCurrent()) return;
    setIsSubmitting(true);
    try {
      await submitSurvey(form.getValues());
      // setScreen("thankyou");
      // Answers leave this tab. Thank-you is the only thing kept for a refresh.
      form.reset(surveyDefaultValues);
      setStep(0);
      setScreen("thankyou");
      clearSurveyDraft();
      // Previous behavior: keep thank-you so a refresh stays on the end screen.
      // writeSurveyDraft({
      //   screen: "thankyou",
      //   step: 0,
      //   values: surveyDefaultValues,
      // });
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to submit the survey. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }, [form, validateCurrent]);

  const handleNext = React.useCallback(() => {
    if (!validateCurrent()) return;
    if (isLastStep) {
      void handleSubmit();
      return;
    }
    goToStep(step + 1);
  }, [goToStep, handleSubmit, isLastStep, step, validateCurrent]);

  const handlePrev = React.useCallback(() => {
    if (step === 0) return;
    goToStep(step - 1);
  }, [goToStep, step]);

  React.useEffect(() => {
    if (screen !== "survey") return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" && question.type !== "text") {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, question.type, screen]);

  if (screen === "welcome") {
    return (
      <HeroScreen
        title={WELCOME_COPY.title}
        paragraphs={WELCOME_COPY.paragraphs}
        ctaLabel={WELCOME_COPY.cta}
        onCta={() => setScreen("survey")}
      />
    );
  }

  if (screen === "thankyou") {
    return (
      <HeroScreen
        title={THANK_YOU_COPY.title}
        paragraphs={[THANK_YOU_COPY.body]}
        ctaLabel={THANK_YOU_COPY.cta}
        ctaHref={WEBSITE_HREF}
        showSuccessIcon
      />
    );
  }

  const fieldValue = values[question.field];

  return (
    <SurveyShell
      sectionIndex={question.sectionIndex}
      progress={getProgressPercent(question.sectionIndex)}
      onPrev={handlePrev}
      onNext={handleNext}
      canGoPrev={step > 0}
      canGoNext={!isLastStep}
    >
      <div className="flex w-full max-w-240 flex-col items-start gap-8 md:mx-auto md:gap-12">
        <QuestionHeader
          number={question.questionNumber}
          prompt={question.prompt}
          helper={question.helper}
        />

        {question.type === "single" ? (
          <SingleSelectQuestion
            value={typeof fieldValue === "string" ? fieldValue : ""}
            options={question.options ?? []}
            onChange={(value) => {
              form.setValue(question.field, value, { shouldDirty: true });
              setError(null);
            }}
          />
        ) : null}

        {question.type === "scale" ? (
          <ScaleQuestion
            value={typeof fieldValue === "number" ? fieldValue : undefined}
            min={question.scaleMin}
            max={question.scaleMax}
            lowLabel={question.scaleLowLabel}
            highLabel={question.scaleHighLabel}
            onChange={(value) => {
              form.setValue(question.field, value, { shouldDirty: true });
              setError(null);
            }}
          />
        ) : null}

        {question.type === "text" ? (
          <TextInputQuestion
            value={typeof fieldValue === "string" ? fieldValue : ""}
            placeholder={question.placeholder}
            actionLabel={question.actionLabel}
            isSubmitting={isSubmitting}
            error={error ?? undefined}
            onChange={(value) => {
              form.setValue(question.field, value, { shouldDirty: true });
              setError(null);
            }}
            onAction={handleNext}
          />
        ) : null}

        {question.type === "dropdown-single" ||
        question.type === "dropdown-multiple" ? (
          <SearchableDropdownQuestion
            options={question.options ?? []}
            mode={question.type === "dropdown-multiple" ? "multiple" : "single"}
            value={
              question.type === "dropdown-multiple"
                ? Array.isArray(fieldValue)
                  ? fieldValue
                  : []
                : typeof fieldValue === "string"
                  ? fieldValue
                  : ""
            }
            placeholder={question.placeholder}
            exclusiveOption={question.exclusiveOption}
            error={error ?? undefined}
            onChange={(value) => {
              form.setValue(question.field, value, { shouldDirty: true });
              setError(null);
            }}
          />
        ) : null}

        {error &&
        question.type !== "text" &&
        question.type !== "dropdown-single" &&
        question.type !== "dropdown-multiple" ? (
          <p className="text-sm text-destructive">{error}</p>
        ) : null}
      </div>
    </SurveyShell>
  );
}
