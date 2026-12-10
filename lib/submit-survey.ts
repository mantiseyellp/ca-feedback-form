import type { SurveyValues } from "@/lib/survey-config";

export type SurveyPayload = {
  submittedAt: string;
  clientName: string;
  q1_duration: string;
  q2_nps: string;
  q2_1_reason: string;
  q3_services: string;
  q4_rm: string;
  q5_contact_frequency: string;
  q6_contact_level: string;
  q7_follow_through: string;
  q8_review: string;
  q9_wealth_vs_goals: string;
  q10_benchmark: string;
  q11_independence: string;
  q12_other_firm: string;
  q13_next_12_months: string;
  q14_wealth_share: string;
  q15_feedback: string;
};

export function toSurveyPayload(values: SurveyValues): SurveyPayload {
  const join = (items: string[]) => items.join(", ");

  return {
    submittedAt: new Date().toISOString(),
    clientName: values.clientName,
    q1_duration: values.q1_duration,
    q2_nps: String(values.q2_nps || ""),
    q2_1_reason: values.q2_1_reason ?? "",
    q3_services: join(values.q3_services),
    q4_rm: values.q4_rm,
    q5_contact_frequency: values.q5_contact_frequency,
    q6_contact_level: values.q6_contact_level,
    q7_follow_through: values.q7_follow_through,
    q8_review: values.q8_review,
    q9_wealth_vs_goals: values.q9_wealth_vs_goals,
    q10_benchmark: String(values.q10_benchmark || ""),
    q11_independence: String(values.q11_independence || ""),
    q12_other_firm: join(values.q12_other_firm),
    q13_next_12_months: join(values.q13_next_12_months),
    q14_wealth_share: values.q14_wealth_share,
    q15_feedback: values.q15_feedback ?? "",
  };
}

export async function submitSurvey(values: SurveyValues) {
  const payload = toSurveyPayload(values);
  const endpoint = process.env.NEXT_PUBLIC_SURVEY_WEBHOOK_URL;

  if (!endpoint) {
    console.info("Survey payload (webhook not configured)", payload);
    return { ok: true, payload };
  }

  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    formData.append(key, value);
  });

  const response = await fetch(endpoint, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Unable to submit the survey. Please try again.");
  }

  return { ok: true, payload };
}
