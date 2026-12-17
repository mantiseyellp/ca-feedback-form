"use client";

import * as React from "react";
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
  optionLabel,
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

// Keep these in sync with the question animations in app/globals.css.
// The next question mounts only after the leave animation ends, so the two
// questions cannot sit on screen together.
const LEAVE_MS = 300;
const ENTER_MS = 380;

type QuestionMotion = "idle" | "exit" | "enter";
type QuestionDirection = "forward" | "back";

// type Screen = "welcome" | "survey" | "thankyou";

export function AnnualSurveyForm() {
  // In-memory only. A refresh always reopened the welcome screen at step 0.
  // const [screen, setScreen] = React.useState<Screen>("welcome");
  // const [step, setStep] = React.useState(0);
  const [screen, setScreen] = React.useState<SurveyScreen>("welcome");
  const [step, setStep] = React.useState(0);
  const [motion, setMotion] = React.useState<QuestionMotion>("idle");
  const [direction, setDirection] = React.useState<QuestionDirection>("forward");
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
  const motionRef = React.useRef(motion);
  const pendingStepRef = React.useRef(0);
  const advanceTimer = React.useRef<number | null>(null);
  valuesRef.current = values;
  stepRef.current = step;
  motionRef.current = motion;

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
      if (nextStep < 0 || nextStep >= QUESTIONS.length) return;
      setError(null);

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced) {
        pendingStepRef.current = nextStep;
        setMotion("idle");
        setStep(nextStep);
        return;
      }

      // The leave is already running. Aim it at the latest requested step.
      if (motionRef.current === "exit") {
        if (nextStep === pendingStepRef.current) return;
        pendingStepRef.current = nextStep;
        setDirection(nextStep >= stepRef.current ? "forward" : "back");
        return;
      }

      if (nextStep === stepRef.current) return;

      pendingStepRef.current = nextStep;
      setDirection(nextStep > stepRef.current ? "forward" : "back");
      setMotion("exit");
    },
    [clearAdvance],
  );

  React.useEffect(() => {
    if (motion !== "exit") return;
    const id = window.setTimeout(() => {
      if (motionRef.current !== "exit") return;
      motionRef.current = "enter";
      setStep(pendingStepRef.current);
      setMotion("enter");
    }, LEAVE_MS);
    return () => window.clearTimeout(id);
  }, [motion]);

  React.useEffect(() => {
    if (motion !== "enter") return;
    const id = window.setTimeout(() => {
      if (motionRef.current !== "enter") return;
      motionRef.current = "idle";
      setMotion("idle");
    }, ENTER_MS);
    return () => window.clearTimeout(id);
  }, [motion]);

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
      if (event.altKey || event.repeat) return;
      const modifier = event.metaKey || event.ctrlKey;
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable ||
          Boolean(target.closest("[data-slot='command']")));

      if (event.key === "Enter" && isLastStep) {
        // The field submits on Enter. Shift+Enter breaks the line.
        if (typing) {
          if (!(event.shiftKey && !modifier)) event.preventDefault();
          return;
        }
        // The Submit button's own click handles Enter while it is focused.
        if (target instanceof HTMLElement && target.closest("button")) return;
        if (event.shiftKey) return;
        event.preventDefault();
        handleNext();
        return;
      }

      if (modifier) return;
      if (typing) return;

      // Safari skips buttons when Tab is pressed, so Select from list never
      // highlights. Chrome already stops there. Catch Tab only while focus
      // is still before that control, then let the next Tab move on.
      if (
        event.key === "Tab" &&
        !event.shiftKey &&
        (question.type === "dropdown-single" ||
          question.type === "dropdown-multiple")
      ) {
        const trigger = document.querySelector<HTMLElement>(
          "[data-survey-dropdown]",
        );
        const current = document.activeElement;
        const beforeTrigger =
          trigger &&
          current !== trigger &&
          (!(current instanceof Element) ||
            current === document.body ||
            current === document.documentElement ||
            Boolean(
              current.compareDocumentPosition(trigger) &
                Node.DOCUMENT_POSITION_FOLLOWING,
            ));
        if (
          trigger &&
          beforeTrigger &&
          trigger.getAttribute("aria-expanded") !== "true"
        ) {
          event.preventDefault();
          trigger.focus({ preventScroll: true });
          return;
        }
      }

      if (event.key === "Enter") {
        const dropdownTrigger =
          target instanceof HTMLElement &&
          target.closest("[data-survey-dropdown]");
        // Enter on the dropdown opens it. Arrows and Enter then belong to the list.
        if (dropdownTrigger) return;
        // The Ok button's click already advances. Handling Enter here too would skip a question.
        if (target instanceof HTMLElement && target.closest("[data-survey-ok]")) {
          return;
        }

        event.preventDefault();
        handleNext();
        return;
      }

      if (
        (question.type === "single" || question.type === "multiple") &&
        /^[a-z]$/i.test(event.key)
      ) {
        const index = event.key.toUpperCase().charCodeAt(0) - 65;
        const rawOption = question.options?.[index];
        if (!rawOption) return;
        const option = optionLabel(rawOption);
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

    const onArrowKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      if (event.altKey || event.metaKey || event.ctrlKey || event.repeat) return;
      // Phones have no up and down keys. This only mirrors the desktop buttons.
      if (!window.matchMedia("(min-width: 768px)").matches) return;

      const arrowTarget = event.target;
      const dropdownOpen = Boolean(
        document.querySelector('[data-survey-dropdown][aria-expanded="true"]'),
      );
      const inList =
        arrowTarget instanceof HTMLElement &&
        Boolean(arrowTarget.closest("[data-slot='command']"));
      // An open list keeps the arrows for its own options.
      if (dropdownOpen || inList) return;

      // A long answer uses the arrows to move between lines. A single-line
      // field does not, so those arrows still move between questions.
      const inMultiline =
        arrowTarget instanceof HTMLElement &&
        (arrowTarget.tagName === "TEXTAREA" || arrowTarget.isContentEditable);
      if (inMultiline) return;

      event.preventDefault();
      event.stopPropagation();
      if (event.key === "ArrowUp") handlePrev();
      else if (!isLastStep) handleNext();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keydown", onArrowKey, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keydown", onArrowKey, true);
    };
  }, [
    clearAdvance,
    commitAnswer,
    handleNext,
    handlePrev,
    isLastStep,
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
          setDirection("forward");
          setMotion(reduced ? "idle" : "enter");
          setScreen("survey");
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
      <div
        key={question.id}
        className={`flex w-full max-w-240 flex-col items-start gap-8 md:mx-auto md:gap-12 ${
          motion === "exit"
            ? direction === "forward"
              ? "survey-leave-forward"
              : "survey-leave-back"
            : motion === "enter"
              ? direction === "forward"
                ? "survey-enter-forward"
                : "survey-enter-back"
              : ""
        }`}
      >
        <QuestionHeader
          number={question.questionNumber}
          prompt={question.prompt}
          helper={question.helper}
        />

        {question.type === "single" ? (
          <SingleSelectQuestion
            value={typeof fieldValue === "string" ? fieldValue : ""}
            options={question.options ?? []}
            error={error ?? undefined}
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
            error={error ?? undefined}
            onChange={(value) => commitAnswer(question.field, value)}
            onAction={handleNext}
          />
        ) : null}

        {question.type === "scale" ? (
          <ScaleQuestion
            value={typeof fieldValue === "number" ? fieldValue : undefined}
            min={question.scaleMin}
            max={question.scaleMax}
            lowLabel={question.scaleLowLabel}
            highLabel={question.scaleHighLabel}
            itemClassName={question.scaleItemClassName}
            error={error ?? undefined}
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
            mobilePlaceholder={question.mobilePlaceholder}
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
            options={(question.options ?? []).map(optionLabel)}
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

      </div>
    </SurveyShell>
  );
}
