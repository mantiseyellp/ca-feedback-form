import {
  QUESTIONS,
  surveyDefaultValues,
  type SurveyValues,
} from "@/lib/survey-config";

// Unfinished survey only. sessionStorage keeps screen, step, and answers
// for this tab, survives a refresh, and is dropped when the tab closes.
// A submitted response is posted by submitSurvey, not stored here.
const SURVEY_DRAFT_KEY = "ca-annual-survey-draft";
const DRAFT_VERSION = 1;

export type SurveyScreen = "welcome" | "survey" | "thankyou";

type SurveyDraft = {
  version: number;
  screen: SurveyScreen;
  step: number;
  values: SurveyValues;
};

function isScreen(value: unknown): value is SurveyScreen {
  return value === "welcome" || value === "survey" || value === "thankyou";
}

function assignField<K extends keyof SurveyValues>(
  target: SurveyValues,
  key: K,
  value: SurveyValues[K],
) {
  target[key] = value;
}

function mergeValues(stored: unknown): SurveyValues {
  const source =
    stored && typeof stored === "object"
      ? (stored as Record<string, unknown>)
      : {};
  const merged: SurveyValues = { ...surveyDefaultValues };

  (Object.keys(surveyDefaultValues) as (keyof SurveyValues)[]).forEach((key) => {
    const fallback = surveyDefaultValues[key];
    const incoming = source[key];

    if (Array.isArray(fallback)) {
      if (
        Array.isArray(incoming) &&
        incoming.every((item) => typeof item === "string")
      ) {
        assignField(merged, key, incoming as SurveyValues[typeof key]);
      }
      return;
    }

    if (typeof fallback === "number") {
      if (typeof incoming === "number" && Number.isFinite(incoming)) {
        assignField(merged, key, incoming as SurveyValues[typeof key]);
      }
      return;
    }

    if (typeof incoming === "string") {
      assignField(merged, key, incoming as SurveyValues[typeof key]);
    }
  });

  return merged;
}

export function readSurveyDraft(): SurveyDraft | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = sessionStorage.getItem(SURVEY_DRAFT_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<SurveyDraft>;
    if (parsed.version !== DRAFT_VERSION || !isScreen(parsed.screen)) return null;

    const step =
      typeof parsed.step === "number" && Number.isInteger(parsed.step)
        ? parsed.step
        : 0;

    return {
      version: DRAFT_VERSION,
      screen: parsed.screen,
      step: Math.min(Math.max(step, 0), Math.max(QUESTIONS.length - 1, 0)),
      values: mergeValues(parsed.values),
    };
  } catch {
    return null;
  }
}

export function writeSurveyDraft(draft: Omit<SurveyDraft, "version">) {
  if (typeof window === "undefined") return;

  const payload: SurveyDraft = { version: DRAFT_VERSION, ...draft };
  sessionStorage.setItem(SURVEY_DRAFT_KEY, JSON.stringify(payload));
}
