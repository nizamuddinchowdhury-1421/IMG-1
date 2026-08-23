import { createFileRoute } from "@tanstack/react-router";
import { Check, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { quizQuestions } from "@/lib/content/quiz";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/practice")({
  component: PracticePage,
});

function PracticePage() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const recordQuiz = useProgress((s) => s.recordQuiz);
  const quizBest = useProgress((s) => s.quizBest);

  const total = quizQuestions.length;
  const q = quizQuestions[index];
  const answered = picked !== null;
  const correct = q != null && picked === q.correct;

  function choose(i: number) {
    if (picked !== null || !q) return;
    setPicked(i);
    if (i === q.correct) setScore((s) => s + 1);
  }

  function next() {
    if (index + 1 >= total) {
      recordQuiz(Math.round((score / total) * 100));
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  }

  function restart() {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const percent = Math.round((score / total) * 100);
    const best = Math.max(quizBest, percent);
    return (
      <div className="mx-auto max-w-xl">
        <p className="text-xs font-medium uppercase tracking-wider text-subtle">
          Practice
        </p>
        <h1 className="mt-2 text-3xl text-fg md:text-4xl">Quiz complete</h1>
        <div className="mt-8 rounded-xl bg-surface p-6 shadow-[var(--shadow-border)]">
          <p className="font-display text-5xl tabular-nums text-fg">{percent}%</p>
          <p className="mt-2 text-muted">
            {score} of {total} correct
            {best > 0 ? ` · best ${best}%` : ""}
          </p>
          <p className="mt-4 text-sm text-muted">
            {percent >= 80
              ? "You can explain the pillars and the trade-offs. Try a scenario next if you have not."
              : percent >= 50
                ? "Solid start. Re-read the lesson that tripped you, then try again."
                : "No stress — open the short lessons, then come back. The quiz is practice, not a gate."}
          </p>
          <Button type="button" className="mt-6" onClick={restart}>
            <RotateCcw />
            Try again
          </Button>
        </div>
      </div>
    );
  }

  if (!q) return null;

  return (
    <div className="mx-auto max-w-xl">
      <p className="text-xs font-medium uppercase tracking-wider text-subtle">
        Practice
      </p>
      <h1 className="mt-2 text-3xl text-fg md:text-4xl">Test yourself</h1>
      <p className="mt-3 text-muted">
        One question at a time. You get the explanation as soon as you pick.
      </p>

      <div className="mt-6 flex items-center justify-between text-sm text-subtle">
        <span className="tabular-nums">
          {index + 1} / {total}
        </span>
        <span className="tabular-nums">{score} correct</span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-elevated">
        <div
          className="h-full bg-accent transition-[width] duration-200 ease-out"
          style={{ width: `${((index + (answered ? 1 : 0)) / total) * 100}%` }}
        />
      </div>

      <div className="mt-8 rounded-xl bg-surface p-5 shadow-[var(--shadow-border)] sm:p-6">
        <h2 className="text-lg text-fg">{q.prompt}</h2>
        <ul className="mt-5 space-y-2">
          {q.choices.map((choice, i) => {
            const show = answered;
            const isRight = i === q.correct;
            const isPick = i === picked;
            return (
              <li key={choice}>
                <button
                  type="button"
                  onClick={() => choose(i)}
                  disabled={answered}
                  className={cn(
                    "flex w-full min-h-11 items-start gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors duration-150",
                    !show &&
                      "bg-elevated text-fg shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]",
                    show && isRight && "bg-success/15 text-fg",
                    show && isPick && !isRight && "bg-danger/15 text-fg",
                    show && !isRight && !isPick && "bg-elevated/50 text-muted",
                  )}
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center">
                    {show && isRight ? (
                      <Check className="size-4 text-success" />
                    ) : show && isPick ? (
                      <X className="size-4 text-danger" />
                    ) : (
                      <span className="text-xs text-subtle">
                        {String.fromCharCode(65 + i)}
                      </span>
                    )}
                  </span>
                  {choice}
                </button>
              </li>
            );
          })}
        </ul>

        {answered ? (
          <div className="mt-5">
            <Badge tone={correct ? "success" : "danger"}>
              {correct ? "Correct" : "Not quite"}
            </Badge>
            <p className="mt-3 text-sm leading-relaxed text-muted">{q.why}</p>
            <Button type="button" className="mt-5" onClick={next}>
              {index + 1 >= total ? "See score" : "Next question"}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
