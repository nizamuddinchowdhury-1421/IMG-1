import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as RotateCcw, h as Check, t as X } from "../_libs/lucide-react.mjs";
import { i as cn } from "./router-BIPANTIv.mjs";
import { t as Button } from "./button-VgCLq8pl.mjs";
import { n as useProgress, t as Badge } from "./progress-BImrVPlp.mjs";
import { t as quizQuestions } from "./quiz-DPcK5oGH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/practice-Vc4Q3AdE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PracticePage() {
	const [index, setIndex] = (0, import_react.useState)(0);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [score, setScore] = (0, import_react.useState)(0);
	const [finished, setFinished] = (0, import_react.useState)(false);
	const recordQuiz = useProgress((s) => s.recordQuiz);
	const quizBest = useProgress((s) => s.quizBest);
	const total = quizQuestions.length;
	const q = quizQuestions[index];
	const answered = picked !== null;
	const correct = q != null && picked === q.correct;
	function choose(i) {
		if (picked !== null || !q) return;
		setPicked(i);
		if (i === q.correct) setScore((s) => s + 1);
	}
	function next() {
		if (index + 1 >= total) {
			recordQuiz(Math.round(score / total * 100));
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
		const percent = Math.round(score / total * 100);
		const best = Math.max(quizBest, percent);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-wider text-subtle",
					children: "Practice"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-3xl text-fg md:text-4xl",
					children: "Quiz complete"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 rounded-xl bg-surface p-6 shadow-[var(--shadow-border)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display text-5xl tabular-nums text-fg",
							children: [percent, "%"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-muted",
							children: [
								score,
								" of ",
								total,
								" correct",
								best > 0 ? ` · best ${best}%` : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm text-muted",
							children: percent >= 80 ? "You can explain the pillars and the trade-offs. Try a scenario next if you have not." : percent >= 50 ? "Solid start. Re-read the lesson that tripped you, then try again." : "No stress — open the short lessons, then come back. The quiz is practice, not a gate."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							className: "mt-6",
							onClick: restart,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), "Try again"]
						})
					]
				})
			]
		});
	}
	if (!q) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-wider text-subtle",
				children: "Practice"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-3xl text-fg md:text-4xl",
				children: "Test yourself"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "One question at a time. You get the explanation as soon as you pick."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex items-center justify-between text-sm text-subtle",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "tabular-nums",
					children: [
						index + 1,
						" / ",
						total
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "tabular-nums",
					children: [score, " correct"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 h-1 overflow-hidden rounded-full bg-elevated",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-accent transition-[width] duration-200 ease-out",
					style: { width: `${(index + (answered ? 1 : 0)) / total * 100}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 rounded-xl bg-surface p-5 shadow-[var(--shadow-border)] sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg text-fg",
						children: q.prompt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-5 space-y-2",
						children: q.choices.map((choice, i) => {
							const show = answered;
							const isRight = i === q.correct;
							const isPick = i === picked;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => choose(i),
								disabled: answered,
								className: cn("flex w-full min-h-11 items-start gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors duration-150", !show && "bg-elevated text-fg shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]", show && isRight && "bg-success/15 text-fg", show && isPick && !isRight && "bg-danger/15 text-fg", show && !isRight && !isPick && "bg-elevated/50 text-muted"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 flex size-5 shrink-0 items-center justify-center",
									children: show && isRight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 text-success" }) : show && isPick ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4 text-danger" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-subtle",
										children: String.fromCharCode(65 + i)
									})
								}), choice]
							}) }, choice);
						})
					}),
					answered ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								tone: correct ? "success" : "danger",
								children: correct ? "Correct" : "Not quite"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-muted",
								children: q.why
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								className: "mt-5",
								onClick: next,
								children: index + 1 >= total ? "See score" : "Next question"
							})
						]
					}) : null
				]
			})
		]
	});
}
//#endregion
export { PracticePage as component };
