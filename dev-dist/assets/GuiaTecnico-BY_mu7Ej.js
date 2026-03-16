import { d as require_jsx_runtime, t as Button } from "./button-aGNdR3KN.js";
import "./react-dom-CJryXle7.js";
import { t as createLucideIcon } from "./createLucideIcon-DMnYI1W8.js";
import { t as CirclePlay } from "./circle-play-CTefCa-6.js";
import { t as FileText } from "./file-text-8Oc2w0gB.js";
import "./es2015-BrJABBFb.js";
import { M as useAppStore, c as CardDescription, d as CardTitle, i as TabsTrigger, j as BookOpen, n as TabsContent, o as Card, r as TabsList, t as Tabs, u as CardHeader } from "./index-Bhi1Z6hz.js";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as DialogTrigger, r as DialogDescription, t as Dialog } from "./dialog-CN9WhlQG.js";
import { t as AspectRatio } from "./aspect-ratio-CshqhSxT.js";
var Download = createLucideIcon("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
	}]
]);
//#endregion
//#region src/pages/GuiaTecnico.tsx
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"Poomsae",
	"Luta",
	"Defesa Pessoal"
];
function GuiaTecnico() {
	const { technicalGuides } = useAppStore();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/GuiaTecnico.tsx:23:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6 max-w-6xl mx-auto pb-10 animate-fade-in-up",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/GuiaTecnico.tsx:24:7",
			"data-prohibitions": "[]",
			className: "flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/GuiaTecnico.tsx:25:9",
				"data-prohibitions": "[]",
				className: "bg-primary/10 p-3 rounded-xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
					"data-uid": "src/pages/GuiaTecnico.tsx:26:11",
					"data-prohibitions": "[editContent]",
					className: "w-8 h-8 text-primary"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/GuiaTecnico.tsx:28:9",
				"data-prohibitions": "[]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					"data-uid": "src/pages/GuiaTecnico.tsx:29:11",
					"data-prohibitions": "[]",
					className: "text-3xl font-bold tracking-tight text-slate-800",
					children: "Guia Técnico e Vídeos"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-uid": "src/pages/GuiaTecnico.tsx:32:11",
					"data-prohibitions": "[]",
					className: "text-muted-foreground mt-1",
					children: "Aperfeiçoe seus movimentos treinando em casa com nossos vídeos de referência e apostilas."
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			"data-uid": "src/pages/GuiaTecnico.tsx:39:7",
			"data-prohibitions": "[editContent]",
			defaultValue: "Poomsae",
			className: "w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
				"data-uid": "src/pages/GuiaTecnico.tsx:40:9",
				"data-prohibitions": "[editContent]",
				className: "grid w-full sm:w-auto sm:inline-grid grid-cols-3 mb-6 h-12",
				children: CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
					"data-uid": "src/pages/GuiaTecnico.tsx:42:13",
					"data-prohibitions": "[editContent]",
					value: cat,
					className: "text-base font-medium px-6",
					children: cat
				}, cat))
			}), CATEGORIES.map((cat) => {
				const items = technicalGuides.filter((g) => g.category === cat);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					"data-uid": "src/pages/GuiaTecnico.tsx:51:13",
					"data-prohibitions": "[editContent]",
					value: cat,
					className: "space-y-6 mt-0",
					children: items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/pages/GuiaTecnico.tsx:53:17",
						"data-prohibitions": "[]",
						className: "text-center py-16 bg-slate-50 border border-dashed rounded-xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
							"data-uid": "src/pages/GuiaTecnico.tsx:54:19",
							"data-prohibitions": "[editContent]",
							className: "w-12 h-12 text-slate-300 mx-auto mb-3"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-uid": "src/pages/GuiaTecnico.tsx:55:19",
							"data-prohibitions": "[]",
							className: "text-slate-500 font-medium",
							children: "Nenhum material cadastrado nesta categoria."
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/pages/GuiaTecnico.tsx:60:17",
						"data-prohibitions": "[editContent]",
						className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
						children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							"data-uid": "src/pages/GuiaTecnico.tsx:62:21",
							"data-prohibitions": "[editContent]",
							className: "overflow-hidden group hover:border-primary/40 hover:shadow-lg transition-all flex flex-col",
							children: [
								item.type === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
									"data-uid": "src/pages/GuiaTecnico.tsx:67:25",
									"data-prohibitions": "[editContent]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
										"data-uid": "src/pages/GuiaTecnico.tsx:68:27",
										"data-prohibitions": "[]",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											"data-uid": "src/pages/GuiaTecnico.tsx:69:29",
											"data-prohibitions": "[]",
											className: "relative cursor-pointer overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AspectRatio, {
												"data-uid": "src/pages/GuiaTecnico.tsx:70:31",
												"data-prohibitions": "[]",
												ratio: 16 / 9,
												className: "bg-slate-100",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													"data-uid": "src/pages/GuiaTecnico.tsx:71:33",
													"data-prohibitions": "[editContent]",
													src: item.thumb || "https://img.usecurling.com/p/600/400?q=martial%20arts&color=gray",
													alt: item.title,
													className: "object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													"data-uid": "src/pages/GuiaTecnico.tsx:79:33",
													"data-prohibitions": "[]",
													className: "absolute inset-0 bg-slate-900/30 group-hover:bg-slate-900/40 transition-colors flex items-center justify-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, {
														"data-uid": "src/pages/GuiaTecnico.tsx:80:35",
														"data-prohibitions": "[editContent]",
														className: "w-16 h-16 text-white/90 group-hover:text-white group-hover:scale-110 transition-all drop-shadow-md"
													})
												})]
											})
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
										"data-uid": "src/pages/GuiaTecnico.tsx:85:27",
										"data-prohibitions": "[editContent]",
										className: "sm:max-w-4xl p-0 overflow-hidden bg-black border-none shadow-2xl",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
												"data-uid": "src/pages/GuiaTecnico.tsx:86:29",
												"data-prohibitions": "[editContent]",
												className: "sr-only",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
													"data-uid": "src/pages/GuiaTecnico.tsx:87:31",
													"data-prohibitions": "[editContent]",
													children: item.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
													"data-uid": "src/pages/GuiaTecnico.tsx:88:31",
													"data-prohibitions": "[]",
													children: "Vídeo demonstrativo do movimento."
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"data-uid": "src/pages/GuiaTecnico.tsx:92:29",
												"data-prohibitions": "[]",
												className: "relative w-full aspect-video bg-black flex items-center justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
													"data-uid": "src/pages/GuiaTecnico.tsx:93:31",
													"data-prohibitions": "[]",
													src: item.url,
													controls: true,
													autoPlay: true,
													className: "w-full h-full outline-none",
													poster: item.thumb,
													children: "Seu navegador não suporta a tag de vídeo."
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-uid": "src/pages/GuiaTecnico.tsx:103:29",
												"data-prohibitions": "[editContent]",
												className: "p-4 bg-slate-900 text-white",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													"data-uid": "src/pages/GuiaTecnico.tsx:104:31",
													"data-prohibitions": "[editContent]",
													className: "font-bold text-lg",
													children: item.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													"data-uid": "src/pages/GuiaTecnico.tsx:105:31",
													"data-prohibitions": "[editContent]",
													className: "text-slate-300 text-sm mt-1",
													children: item.description
												})]
											})
										]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-uid": "src/pages/GuiaTecnico.tsx:110:25",
									"data-prohibitions": "[]",
									className: "relative overflow-hidden bg-blue-50/50 p-6 flex items-center justify-center border-b border-slate-100 h-48",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
										"data-uid": "src/pages/GuiaTecnico.tsx:111:27",
										"data-prohibitions": "[editContent]",
										className: "w-16 h-16 text-blue-500 drop-shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
									"data-uid": "src/pages/GuiaTecnico.tsx:115:23",
									"data-prohibitions": "[editContent]",
									className: "p-5 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
										"data-uid": "src/pages/GuiaTecnico.tsx:116:25",
										"data-prohibitions": "[editContent]",
										className: "text-lg text-slate-800 leading-tight group-hover:text-primary transition-colors",
										children: item.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
										"data-uid": "src/pages/GuiaTecnico.tsx:119:25",
										"data-prohibitions": "[editContent]",
										className: "line-clamp-3 mt-2 leading-relaxed text-sm",
										children: item.description
									})]
								}),
								item.type === "pdf" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-uid": "src/pages/GuiaTecnico.tsx:124:25",
									"data-prohibitions": "[]",
									className: "p-5 pt-0 mt-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										"data-uid": "src/pages/GuiaTecnico.tsx:125:27",
										"data-prohibitions": "[]",
										asChild: true,
										variant: "outline",
										className: "w-full gap-2 border-blue-200 text-blue-700 hover:bg-blue-50 hover:text-blue-800",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											"data-uid": "src/pages/GuiaTecnico.tsx:130:29",
											"data-prohibitions": "[]",
											href: item.url,
											download: true,
											target: "_blank",
											rel: "noreferrer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
												"data-uid": "src/pages/GuiaTecnico.tsx:131:31",
												"data-prohibitions": "[editContent]",
												className: "w-4 h-4"
											}), " Baixar PDF"]
										})
									})
								})
							]
						}, item.id))
					})
				}, cat);
			})]
		})]
	});
}
//#endregion
export { GuiaTecnico as default };

//# sourceMappingURL=GuiaTecnico-BY_mu7Ej.js.map