import { b as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as ArrowRight, c as ListChecks, f as Gauge, g as BookOpen, i as Sparkles, n as Users, o as RefreshCw, s as MessagesSquare, u as Layers } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-VgCLq8pl.mjs";
import { n as useProgress, t as Badge } from "./progress-BImrVPlp.mjs";
import { r as lessons } from "./lessons-D738Fiza.mjs";
import { n as scenarios } from "./scenarios-B4B8OVYr.mjs";
import { t as useHydrated } from "./use-hydrated-BRQLb_xd.mjs";
import { t as quizQuestions } from "./quiz-DPcK5oGH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DRHeCiyz.js
var import_jsx_runtime = require_jsx_runtime();
var pillars = [
	{
		icon: Layers,
		title: "Process",
		text: "The steps that turn inputs into something useful."
	},
	{
		icon: Users,
		title: "Resources",
		text: "People, tools, time, and money — used on purpose."
	},
	{
		icon: Gauge,
		title: "Capacity",
		text: "How much the system can handle without breaking."
	},
	{
		icon: Sparkles,
		title: "Quality",
		text: "Doing the right thing the same way, as the customer sees it."
	},
	{
		icon: RefreshCw,
		title: "Improvement",
		text: "Measure, learn, adjust. Never treat launch as the end."
	}
];
function Home() {
	const hydrated = useHydrated();
	const lessonsDone = useProgress((s) => s.lessonsDone);
	const scenariosDone = useProgress((s) => s.scenariosDone);
	const quizBest = useProgress((s) => s.quizBest);
	const reset = useProgress((s) => s.reset);
	const started = hydrated && (lessonsDone.length + scenariosDone.length > 0 || quizBest > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						tone: "accent",
						children: "Industry & operations"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 max-w-xl text-4xl text-fg md:text-5xl",
						children: "Operations, explained simply."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-lg text-base text-muted",
						children: "Short lessons in plain language, then workplace scenarios with a short model answer and a “why.” Built from the industry landscape and operations fundamentals lectures."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-7 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/scenarios",
								children: ["Try a scenario", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "secondary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/learn",
								children: "Read the basics"
							})
						})]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-wider text-subtle",
						children: "Your progress"
					}), started ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex justify-between text-muted",
								children: ["Lessons", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tabular-nums text-fg",
									children: [
										lessonsDone.length,
										"/",
										lessons.length
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex justify-between text-muted",
								children: ["Scenarios", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tabular-nums text-fg",
									children: [
										scenariosDone.length,
										"/",
										scenarios.length
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex justify-between text-muted",
								children: ["Best quiz", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums text-fg",
									children: quizBest > 0 ? `${quizBest}%` : "—"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: reset,
						className: "mt-4 text-xs text-subtle hover:text-muted",
						children: "Reset progress"
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted",
						children: [
							lessons.length,
							" short lessons. ",
							scenarios.length,
							" scenarios with model answers. ",
							quizQuestions.length,
							" practice questions. Nothing is locked — start with a story."
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl text-fg",
					children: "Five ideas that show up everywhere"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-2xl text-sm text-muted",
					children: "If a system is failing, one of these was ignored. Learn to name them out loud."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5",
					children: pillars.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-lg bg-surface p-4 shadow-[var(--shadow-border)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, {
								className: "size-4 text-accent",
								strokeWidth: 1.75
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 font-medium text-fg",
								children: p.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: p.text
							})
						]
					}, p.title))
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-3 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathCard, {
						to: "/learn",
						icon: BookOpen,
						kicker: `${lessons.length} lessons`,
						title: "Learn the basics",
						body: "Plain-language notes. Everyday pictures. Four to five minutes each."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathCard, {
						to: "/scenarios",
						icon: MessagesSquare,
						kicker: `${scenarios.length} cases`,
						title: "Work a scenario",
						body: "Read a workplace story, write your take, then open the short answer and the why."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathCard, {
						to: "/practice",
						icon: ListChecks,
						kicker: `${quizQuestions.length} questions`,
						title: "Test yourself",
						body: "Short multiple-choice with an explanation after every item."
					})
				]
			})
		]
	});
}
function PathCard({ to, icon: Icon, kicker, title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: "group flex flex-col rounded-xl bg-surface p-5 shadow-[var(--shadow-border)] transition-[box-shadow,transform] duration-200 ease-out hover:shadow-[var(--shadow-border-hover)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				className: "size-4 text-accent",
				strokeWidth: 1.75
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-xs font-medium uppercase tracking-wider text-subtle",
				children: kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-display text-xl text-fg",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 flex-1 text-sm text-muted",
				children: body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "mt-4 inline-flex items-center gap-1 text-sm text-accent",
				children: ["Open", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" })]
			})
		]
	});
}
//#endregion
export { Home as component };
