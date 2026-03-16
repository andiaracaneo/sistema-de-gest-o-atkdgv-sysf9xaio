import { d as require_jsx_runtime, f as require_react, h as __toESM, t as Button } from "./button-aGNdR3KN.js";
import { I as useLocation, P as Link } from "./index-BpcUnuX1.js";
//#region src/pages/NotFound.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var NotFound = () => {
	const location = useLocation();
	(0, import_react.useEffect)(() => {
		console.error("404 Error: User attempted to access non-existent route:", location.pathname);
	}, [location.pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/pages/NotFound.tsx:13:5",
		"data-prohibitions": "[]",
		className: "min-h-screen flex items-center justify-center bg-slate-50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/NotFound.tsx:14:7",
			"data-prohibitions": "[]",
			className: "text-center space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					"data-uid": "src/pages/NotFound.tsx:15:9",
					"data-prohibitions": "[]",
					className: "text-6xl font-bold text-primary",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-uid": "src/pages/NotFound.tsx:16:9",
					"data-prohibitions": "[]",
					className: "text-xl text-slate-600",
					children: "Página não encontrada"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-uid": "src/pages/NotFound.tsx:17:9",
					"data-prohibitions": "[]",
					className: "text-sm text-slate-400 max-w-sm mx-auto",
					children: "O caminho que você tentou acessar não existe ou foi movido."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/pages/NotFound.tsx:20:9",
					"data-prohibitions": "[]",
					className: "pt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						"data-uid": "src/pages/NotFound.tsx:21:11",
						"data-prohibitions": "[]",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							"data-uid": "src/pages/NotFound.tsx:22:13",
							"data-prohibitions": "[]",
							to: "/",
							children: "Voltar para o Início"
						})
					})
				})
			]
		})
	});
};
//#endregion
export { NotFound as default };

//# sourceMappingURL=NotFound-COza5Zq9.js.map