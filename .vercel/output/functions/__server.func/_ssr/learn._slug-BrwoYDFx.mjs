import { b as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-VgCLq8pl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/learn._slug-BrwoYDFx.js
var import_jsx_runtime = require_jsx_runtime();
function LessonMissing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-lg py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl text-fg",
				children: "Lesson not found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "That lesson is not in this set."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/learn",
					children: "All lessons"
				})
			})
		]
	});
}
//#endregion
export { LessonMissing as notFoundComponent };
