import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as cn } from "./router-BIPANTIv.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/progress-BImrVPlp.js
var import_jsx_runtime = require_jsx_runtime();
function Badge({ className, tone = "muted", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium tracking-wide", tone === "muted" && "bg-elevated text-muted", tone === "accent" && "bg-accent/15 text-accent", tone === "success" && "bg-success/15 text-success", tone === "danger" && "bg-danger/15 text-danger", tone === "paper" && "bg-paper/10 text-paper", className),
		...props
	});
}
var useProgress = create()(persist((set, get) => ({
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
			quizBest: Math.max(get().quizBest, percent)
		});
	},
	setNote: (scenarioId, questionId, text) => {
		const notes = get().notes;
		set({ notes: {
			...notes,
			[scenarioId]: {
				...notes[scenarioId] ?? {},
				[questionId]: text
			}
		} });
	},
	reveal: (scenarioId, questionId) => {
		const current = get().revealed[scenarioId] ?? [];
		if (current.includes(questionId)) return;
		set({ revealed: {
			...get().revealed,
			[scenarioId]: [...current, questionId]
		} });
	},
	reset: () => set({
		lessonsDone: [],
		scenariosDone: [],
		quizBest: 0,
		quizAttempts: 0,
		notes: {},
		revealed: {}
	})
}), { name: "ops-primer-progress" }));
//#endregion
export { useProgress as n, Badge as t };
