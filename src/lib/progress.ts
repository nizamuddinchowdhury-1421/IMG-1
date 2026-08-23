import { create } from "zustand";
import { persist } from "zustand/middleware";

type ProgressState = {
  lessonsDone: string[];
  scenariosDone: string[];
  quizBest: number;
  quizAttempts: number;
  notes: Record<string, Record<string, string>>;
  revealed: Record<string, string[]>;
  markLesson: (slug: string) => void;
  markScenario: (id: string) => void;
  recordQuiz: (percent: number) => void;
  setNote: (scenarioId: string, questionId: string, text: string) => void;
  reveal: (scenarioId: string, questionId: string) => void;
  reset: () => void;
};

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      lessonsDone: [],
      scenariosDone: [],
      quizBest: 0,
      quizAttempts: 0,
      notes: {},
      revealed: {},
      markLesson: (slug) => {
        if (get().lessonsDone.includes(slug)) return;
        set({ lessonsDone: [...get().lessonsDone, slug] });
      },
      markScenario: (id) => {
        if (get().scenariosDone.includes(id)) return;
        set({ scenariosDone: [...get().scenariosDone, id] });
      },
      recordQuiz: (percent) => {
        set({
          quizAttempts: get().quizAttempts + 1,
          quizBest: Math.max(get().quizBest, percent),
        });
      },
      setNote: (scenarioId, questionId, text) => {
        const notes = get().notes;
        set({
          notes: {
            ...notes,
            [scenarioId]: { ...(notes[scenarioId] ?? {}), [questionId]: text },
          },
        });
      },
      reveal: (scenarioId, questionId) => {
        const current = get().revealed[scenarioId] ?? [];
        if (current.includes(questionId)) return;
        set({
          revealed: {
            ...get().revealed,
            [scenarioId]: [...current, questionId],
          },
        });
      },
      reset: () =>
        set({
          lessonsDone: [],
          scenariosDone: [],
          quizBest: 0,
          quizAttempts: 0,
          notes: {},
          revealed: {},
        }),
    }),
    { name: "ops-primer-progress" },
  ),
);
