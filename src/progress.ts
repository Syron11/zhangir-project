export type ModuleProgress = {
  answers: Record<string, string>;
  quiz: Record<string, number>;
  complete: boolean;
};
export type Progress = {
  version: 1;
  modules: Record<string, ModuleProgress>;
  teacher: boolean;
};
export const STORAGE_KEY = "beyond-words:v1";
export const emptyProgress = (): Progress => ({
  version: 1,
  modules: {},
  teacher: false,
});
export const emptyModule = (): ModuleProgress => ({
  answers: {},
  quiz: {},
  complete: false,
});
export function parseProgress(raw: string | null): Progress {
  if (!raw) return emptyProgress();
  const data: unknown = JSON.parse(raw);
  if (
    !data ||
    typeof data !== "object" ||
    !("version" in data) ||
    data.version !== 1 ||
    !("modules" in data) ||
    !data.modules ||
    typeof data.modules !== "object"
  )
    throw new Error("Unrecognised progress format");
  const p = emptyProgress();
  if ("teacher" in data) p.teacher = data.teacher === true;
  for (const [id, value] of Object.entries(data.modules)) {
    if (!/^[1-6]$/.test(id) || !value || typeof value !== "object") continue;
    const v = value as Record<string, unknown>;
    const answers: Record<string, string> = {};
    const quiz: Record<string, number> = {};
    if (v.answers && typeof v.answers === "object")
      for (const [k, a] of Object.entries(v.answers))
        if (typeof a === "string" && k.length < 100)
          answers[k] = a.slice(0, 20000);
    if (v.quiz && typeof v.quiz === "object")
      for (const [k, a] of Object.entries(v.quiz))
        if (Number.isInteger(a) && Number(a) >= 0 && Number(a) <= 2)
          quiz[k] = Number(a);
    p.modules[id] = { answers, quiz, complete: v.complete === true };
  }
  return p;
}
export function requiredAnswerKeys(activityCount: number): string[] {
  return [
    ...Array.from({ length: activityCount }, (_, i) => `activity-${i}`),
    "assessment",
    "reflection",
  ];
}
export function readyToComplete(
  p: ModuleProgress,
  correct: number[],
  activityCount = 3,
): boolean {
  return (
    requiredAnswerKeys(activityCount).every(
      (k) => (p.answers[k] || "").trim().length >= 20,
    ) && correct.every((a, i) => p.quiz[String(i)] === a)
  );
}
