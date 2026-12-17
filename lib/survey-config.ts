import { z } from "zod";
import { RELATIONSHIP_MANAGERS } from "@/lib/rm-list";

export const CONTACT_US_HREF = "mailto:garimagulati@clientassociates.com";
export const WEBSITE_HREF = "https://clientassociates.com/";

export const WELCOME_COPY = {
  title: "We value your feedback",
  paragraphs: [
    "At Client Associates, your experience matters the most to us. As a trusted multi-family office, we’re committed to continuously enhancing the way we serve you.",
    "This short survey will help us understand what we’re doing well and where we can do better. Your insights are invaluable, and your responses will remain completely confidential.",
    "Thank you for your time and trust.",
  ],
  cta: "Start the survey",
};

export const THANK_YOU_COPY = {
  title: "Thank you for your feedback",
  body: "Your response has been successfully submitted.",
  cta: "Visit our website",
};

export const SERVICE_OPTIONS: readonly TileOption[] = [
  { label: "Private Wealth Management" , className: "md:text-lg"},
  { label: "Family Office",className: "md:text-lg" },
  { label: "Estate Planning",className: "md:text-lg" },
  { label: "Real Estate Advisory",className: "md:text-lg" },
  { label: "Investment Banking",className: "md:text-lg" },
  { label: "Lending Solutions",className: "md:text-lg" },
  { label: "Insurance Solutions",className: "md:text-lg" },
  { label: "Immigration Services",className: "md:text-lg" },
  { label: "Investination India",className: "md:text-lg" },
];

export const OTHER_FIRM_OPTIONS: readonly TileOption[] = [
  { label: "Private Wealth Management",className: "md:text-lg" },
  { label: "Family Office",className: "md:text-lg" },
  { label: "Estate Planning",className: "md:text-lg" },
  { label: "Real Estate Advisory",className: "md:text-lg" },
  { label: "Investment Banking",className: "md:text-lg" },
  { label: "Lending Solutions",className: "md:text-lg" },
  { label: "Insurance Solutions",className: "md:text-lg" },
  { label: "Immigration Services",className: "md:text-lg" },
  {
    label: "Investments with another wealth manager or private bank",
    // 24px and 18px spill out of the tile. 16px stays inside.
    className: "md:text-base md:leading-tight leading-tight",
  },
  { label: "None",className: "md:text-lg" },
];

// Longer lines use 20px on desktop. 24px spills out of the tile.
export const NEXT_12_MONTHS_OPTIONS: readonly TileOption[] = [
  { label: "Succession or estate planning", className: "md:text-base"  },
  { label: "Involving the next generation", className: "md:text-lg" },
  { label: "Buying or selling property", className: "md:text-lg" },
  { label: "Borrowing against assets",className: "md:text-lg" },
  { label: "Insurance cover",className: "md:text-lg" },
  { label: "Selling a business or raising capital", className: "md:text-base md:leading-tight leading-tight" },
  { label: "Investing or relocating abroad", className: "md:text-base " },
  { label: "None",className: "md:text-lg" },
];

export const surveySchema = z.object({
  clientName: z.string().min(1, "Please enter your name"),
  q1_duration: z.string().min(1, "Please select an option"),
  q2_nps: z.number().min(1).max(10),
  q2_1_reason: z.string().optional(),
  q3_services: z.array(z.string()).min(1, "Please select at least one service"),
  q4_rm: z.string().min(1, "Please select your Relationship Manager"),
  q5_contact_frequency: z.string().min(1, "Please select an option"),
  q6_contact_level: z.string().min(1, "Please select an option"),
  q7_follow_through: z.string().min(1, "Please select an option"),
  q8_review: z.string().min(1, "Please select an option"),
  q9_wealth_vs_goals: z.string().min(1, "Please select an option"),
  q10_benchmark: z.number().min(1).max(5),
  q11_independence: z.number().min(1).max(5),
  q12_other_firm: z.array(z.string()).min(1, "Please select at least one option"),
  q13_next_12_months: z
    .array(z.string())
    .min(1, "Please select at least one option"),
  q14_wealth_share: z.string().min(1, "Please select an option"),
  q15_feedback: z.string().optional(),
});

export type SurveyValues = z.infer<typeof surveySchema>;

export const surveyDefaultValues: SurveyValues = {
  clientName: "",
  q1_duration: "",
  q2_nps: 0 as unknown as number,
  q2_1_reason: "",
  q3_services: [],
  q4_rm: "",
  q5_contact_frequency: "",
  q6_contact_level: "",
  q7_follow_through: "",
  q8_review: "",
  q9_wealth_vs_goals: "",
  q10_benchmark: 0 as unknown as number,
  q11_independence: 0 as unknown as number,
  q12_other_firm: [],
  q13_next_12_months: [],
  q14_wealth_share: "",
  q15_feedback: "",
};

export type QuestionType =
  | "text"
  | "single"
  | "multiple"
  | "scale"
  | "dropdown-single"
  | "dropdown-multiple";

/** Tile copy plus optional text classes. Omitted className keeps 16px mobile / 24px desktop. */
export type TileOption = {
  label: string;
  className?: string;
};

export type SurveyOption = string | TileOption;

export function optionLabel(option: SurveyOption) {
  return typeof option === "string" ? option : option.label;
}

export function optionClassName(option: SurveyOption) {
  return typeof option === "string" ? undefined : option.className;
}

export type SurveyQuestion = {
  id: string;
  field: keyof SurveyValues;
  sectionIndex: number;
  questionNumber: string;
  prompt: string;
  type: QuestionType;
  required: boolean;
  options?: readonly SurveyOption[];
  /** Numbered scale boxes. Omitted keeps the current mobile and desktop type. */
  scaleItemClassName?: string;
  placeholder?: string;
  /** Phone-only placeholder. Desktop keeps `placeholder`. */
  mobilePlaceholder?: string;
  multiline?: boolean;
  helper?: string;
  scaleMin?: number;
  scaleMax?: number;
  scaleLowLabel?: string;
  scaleHighLabel?: string;
  exclusiveOption?: string;
  actionLabel?: "Ok" | "Submit";
};

export const SECTIONS = [
  { id: "association", title: "Association" },
  { id: "relationship-manager", title: "The Relationship Manager" },
  { id: "advice-and-outcomes", title: "Advice and outcomes" },
  { id: "gaps-and-whats-next", title: "Gaps and what’s next" },
] as const;

export const QUESTIONS: SurveyQuestion[] = [
  {
    id: "clientName",
    field: "clientName",
    sectionIndex: 0,
    questionNumber: "",
    prompt: "What is your name?",
    type: "text",
    required: true,
    // placeholder: "Full name",
    placeholder: "Jane Doe",
    actionLabel: "Ok",
  },
  {
    id: "q1",
    field: "q1_duration",
    sectionIndex: 0,
    questionNumber: "01",
    prompt: "What is the duration of your association with us?",
    type: "single",
    required: true,
    options: [
      { label: "Less than 1 year",className: "md:text-lg" },
      { label: "1 – 5 Years",className: "md:text-lg" },
      { label: "More than 5 Years",className: "md:text-lg" },
    ],
  },
  {
    id: "q2",
    field: "q2_nps",
    sectionIndex: 0,
    questionNumber: "02",
    prompt: "How likely are you to recommend us to a friend or family member?",
    type: "scale",
    required: true,
    scaleMin: 1,
    scaleMax: 10,
    scaleLowLabel: "Not at all likely",
    scaleHighLabel: "Extremely likely",
  },
  {
    id: "q2_1",
    field: "q2_1_reason",
    sectionIndex: 0,
    questionNumber: "02.1",
    prompt: "What is the main reason for your score?",
    type: "text",
    required: false,
    // placeholder: "Optional",
    placeholder: "Type your answer here...",
    mobilePlaceholder: "Optional",
    multiline: true,
    actionLabel: "Ok",
  },
  {
    id: "q3",
    field: "q3_services",
    sectionIndex: 0,
    questionNumber: "03",
    prompt: "Which services do you currently use?",
    type: "multiple",
    required: true,
    options: SERVICE_OPTIONS,
    helper: "Select all that apply",
    placeholder: "Select from list",
    actionLabel: "Ok",
  },
  {
    id: "q4",
    field: "q4_rm",
    sectionIndex: 1,
    questionNumber: "04",
    prompt: "Who is your relationship manager?",
    type: "dropdown-single",
    required: true,
    options: RELATIONSHIP_MANAGERS,
    placeholder: "Select from list",
    actionLabel: "Ok",
  },
  {
    id: "q5",
    field: "q5_contact_frequency",
    sectionIndex: 1,
    questionNumber: "05",
    prompt:
      "In the past 12 months, how often did your Relationship Manager contact you on their own initiative?",
    type: "single",
    required: true,
    options: [
      { label: "Monthly or more",className: "md:text-lg" },
      { label: "Every quarter",className: "md:text-lg" },
      { label: "Once or twice",className: "md:text-lg" },
      { label: "Not at all",className: "md:text-lg" },
    ],
  },
  {
    id: "q6",
    field: "q6_contact_level",
    sectionIndex: 1,
    questionNumber: "06",
    prompt: "Was that level of contact right for you?",
    type: "single",
    required: true,
    options: [
      { label: "Too little",className: "md:text-lg" },
      { label: "About right",className: "md:text-lg" },
      { label: "Too much",className: "md:text-lg" },
    ],
  },
  {
    id: "q7",
    field: "q7_follow_through",
    sectionIndex: 1,
    questionNumber: "07",
    prompt:
      "When you raised a request or we agreed on an action, did we follow it through?",
    type: "single",
    required: true,
    options: [
      { label: "Always",className: "md:text-lg" },
      { label: "Mostly",className: "md:text-lg" },
      { label: "Sometimes",className: "md:text-lg" },
      { label: "Rarely",className: "md:text-lg" },
      { label: "I didn’t raise any",className: "md:text-lg" },
    ],
  },
  {
    id: "q8",
    field: "q8_review",
    sectionIndex: 1,
    questionNumber: "08",
    prompt:
      "Did you have a formal portfolio or goals review with us in the past 12 months?",
    type: "single",
    required: true,
    options: [
      { label: "Yes, more than once",className: "md:text-lg" },
      { label: "Yes, once",className: "md:text-lg" },
      { label: "No",className: "md:text-lg" },
    ],
  },
  {
    id: "q9",
    field: "q9_wealth_vs_goals",
    sectionIndex: 2,
    questionNumber: "09",
    prompt:
      "Against the goals agreed with us (growth, income, preservation or liquidity), how has your wealth done in the past 12 months?",
    type: "single",
    required: true,
    options: [
      { label: "Ahead of goals",className: "md:text-lg" },
      { label: "On track",className: "md:text-lg" },
      { label: "Slightly behind",className: "md:text-lg" },
      { label: "Well behind",className: "md:text-lg" },
      { label: "No goals were agreed",className: "md:text-lg" },
      { label: "Not sure",className: "md:text-lg" },
    ],
  },
  {
    id: "q10",
    field: "q10_benchmark",
    sectionIndex: 2,
    questionNumber: "10",
    prompt:
      "I understand how my portfolio has performed against its agreed benchmark.",
    type: "scale",
    required: true,
    scaleMin: 1,
    scaleMax: 5,
    scaleLowLabel: "Strongly disagree",
    scaleHighLabel: "Strongly agree",
  },
  {
    id: "q11",
    field: "q11_independence",
    sectionIndex: 2,
    questionNumber: "11",
    prompt:
      "I am confident the advice I receive is independent and in my best interest.",
    type: "scale",
    required: true,
    scaleMin: 1,
    scaleMax: 5,
    scaleLowLabel: "Strongly disagree",
    scaleHighLabel: "Strongly agree",
  },
  {
    id: "q12",
    field: "q12_other_firm",
    sectionIndex: 3,
    questionNumber: "12",
    prompt:
      "In the past 12 months, did you use another firm for any of these?",
    type: "multiple",
    required: true,
    options: OTHER_FIRM_OPTIONS,
    helper: "Select all that apply",
    placeholder: "Select from list",
    exclusiveOption: "None",
    actionLabel: "Ok",
  },
  {
    id: "q13",
    field: "q13_next_12_months",
    sectionIndex: 3,
    questionNumber: "13",
    prompt: "Which of these are likely to matter to you in the next 12 months?",
    type: "multiple",
    required: true,
    options: NEXT_12_MONTHS_OPTIONS,
    helper: "Select all that apply",
    placeholder: "Select from list",
    exclusiveOption: "None",
    actionLabel: "Ok",
  },
  {
    id: "q14",
    field: "q14_wealth_share",
    sectionIndex: 3,
    questionNumber: "14",
    prompt:
      "Over the next 12 months, do you expect the share of your family’s wealth with us to…",
    type: "single",
    required: true,
    options: [
      { label: "Increase",className: "md:text-lg" },
      { label: "Stay the same",className: "md:text-lg" },
      { label: "Decrease",className: "md:text-lg" },
      { label: "Not sure",className: "md:text-lg" },
    ],
  },
  {
    id: "q15",
    field: "q15_feedback",
    sectionIndex: 3,
    questionNumber: "15",
    prompt: "What one thing should we do differently in the coming year?",
    type: "text",
    required: false,
    // placeholder: "Optional",
    placeholder: "Type your answer here...",
    mobilePlaceholder: "Optional",
    multiline: true,
    actionLabel: "Submit",
  },
];

export function getProgressPercent(sectionIndex: number) {
  return ((sectionIndex + 1) / SECTIONS.length) * 100;
}

export function isQuestionAnswered(
  question: SurveyQuestion,
  values: SurveyValues,
) {
  const value = values[question.field];

  if (!question.required) return true;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "number") return value >= 1;
  return Boolean(value && String(value).trim());
}
