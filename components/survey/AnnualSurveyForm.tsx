"use client";

import * as React from "react";
import { addTransitionType, startTransition, ViewTransition } from "react";
import { useForm, useWatch } from "react-hook-form";

import { HeroScreen } from "@/components/survey/HeroScreen";
import { MultiSelectQuestion } from "@/components/survey/MultiSelectQuestion";
import { optionLetter } from "@/components/survey/ChoiceKey";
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
  const valuesRef = React.useRef(values);
  const stepRef = React.useRef(step);
  const advanceTimer = React.useRef<number | null>(null);
  valuesRef.current = values;
  stepRef.current = step;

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

  const clearAdvance = React.useCallback(() => {
    if (advanceTimer.current === null) return;
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = null;
  }, []);

  const goToStep = React.useCallback(
    (nextStep: number) => {
      clearAdvance();
      const direction =
        nextStep >= stepRef.current ? "survey-forward" : "survey-back";
      setError(null);
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced) {
        setStep(nextStep);
        return;
      }
      startTransition(() => {
        addTransitionType(direction);
        setStep(nextStep);
      });
    },
    [clearAdvance],
  );

  const validateCurrent = React.useCallback(() => {
    if (!isQuestionAnswered(question, valuesRef.current)) {
      setError("Please complete this question before continuing.");
      return false;
    }
    setError(null);
    return true;
  }, [question]);

  const commitAnswer = React.useCallback(
    (field: keyof SurveyValues, value: SurveyValues[keyof SurveyValues]) => {
      form.setValue(field, value, { shouldDirty: true });
      valuesRef.current = { ...valuesRef.current, [field]: value };
      setError(null);
    },
    [form],
  );

  const scheduleAdvance = React.useCallback(() => {
    clearAdvance();
    advanceTimer.current = window.setTimeout(() => {
      advanceTimer.current = null;
      const next = stepRef.current + 1;
      if (next >= QUESTIONS.length) return;
      goToStep(next);
    }, 260);
  }, [clearAdvance, goToStep]);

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
    return () => clearAdvance();
  }, [clearAdvance]);

  React.useEffect(() => {
    if (screen !== "survey") return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable ||
          Boolean(target.closest("[data-slot='command']")));
      if (typing) return;

      if (event.key === "Enter") {
        event.preventDefault();
        handleNext();
        return;
      }

      if (
        (question.type === "single" || question.type === "multiple") &&
        /^[a-z]$/i.test(event.key)
      ) {
        const index = event.key.toUpperCase().charCodeAt(0) - 65;
        const option = question.options?.[index];
        if (!option) return;
        event.preventDefault();

        if (question.type === "single") {
          if (valuesRef.current[question.field] === option) {
            commitAnswer(question.field, "");
            clearAdvance();
            return;
          }
          commitAnswer(question.field, option);
          scheduleAdvance();
          return;
        }

        const current = Array.isArray(valuesRef.current[question.field])
          ? [...(valuesRef.current[question.field] as string[])]
          : [];
        const exclusive = question.exclusiveOption;
        const nextValues =
          exclusive && option === exclusive
            ? current.includes(exclusive)
              ? []
              : [exclusive]
            : (() => {
                const withoutExclusive = exclusive
                  ? current.filter((item) => item !== exclusive)
                  : current;
                return withoutExclusive.includes(option)
                  ? withoutExclusive.filter((item) => item !== option)
                  : [...withoutExclusive, option];
              })();
        commitAnswer(question.field, nextValues);
        return;
      }

      if (question.type === "scale" && /^[0-9]$/.test(event.key)) {
        const min = question.scaleMin ?? 1;
        const max = question.scaleMax ?? 10;
        const number = event.key === "0" ? 10 : Number(event.key);
        if (number < min || number > max) return;
        event.preventDefault();
        commitAnswer(question.field, number);
        scheduleAdvance();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    clearAdvance,
    commitAnswer,
    handleNext,
    question,
    scheduleAdvance,
    screen,
  ]);

  if (screen === "welcome") {
    return (
      <HeroScreen
        title={WELCOME_COPY.title}
        paragraphs={WELCOME_COPY.paragraphs}
        ctaLabel={WELCOME_COPY.cta}
        onCta={() => {
          const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;
          if (reduced) {
            setScreen("survey");
            return;
          }
          startTransition(() => {
            addTransitionType("survey-forward");
            setScreen("survey");
          });
        }}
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
      <ViewTransition
        key={question.id}
        default="none"
        enter={{
          "survey-forward": "survey-forward",
          "survey-back": "survey-back",
          default: "survey-forward",
        }}
        exit={{
          "survey-forward": "survey-forward",
          "survey-back": "survey-back",
          default: "survey-forward",
        }}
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
              commitAnswer(question.field, value);
              if (value) scheduleAdvance();
            }}
            onReselect={() => {
              commitAnswer(question.field, "");
              clearAdvance();
            }}
          />
        ) : null}

        {question.type === "multiple" ? (
          <MultiSelectQuestion
            value={Array.isArray(fieldValue) ? fieldValue : []}
            options={question.options ?? []}
            exclusiveOption={question.exclusiveOption}
            onChange={(value) => commitAnswer(question.field, value)}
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
              commitAnswer(question.field, value);
              scheduleAdvance();
            }}
          />
        ) : null}

        {question.type === "text" ? (
          <TextInputQuestion
            value={typeof fieldValue === "string" ? fieldValue : ""}
            placeholder={question.placeholder}
            actionLabel={question.actionLabel}
            isSubmitting={isSubmitting}
            multiline={question.multiline}
            error={error ?? undefined}
            onChange={(value) => commitAnswer(question.field, value)}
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
              commitAnswer(question.field, value);
              if (
                question.type === "dropdown-single" &&
                typeof value === "string" &&
                value
              ) {
                scheduleAdvance();
              }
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
      </ViewTransition>
    </SurveyShell>
  );
}
