import { d as require_jsx_runtime } from "./button-aGNdR3KN.js";
import { t as Check } from "./check-DNe63Jg1.js";
import { T as X } from "./index-DW0H7j3_.js";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as DialogTrigger, t as Dialog } from "./dialog-BmCI2bTO.js";
//#region src/components/dashboard/TheoryQuestions.ts
var amarelaQuestions = [
	{
		id: 1,
		type: "radio",
		text: "Sabendo-se que a Mestra responsável pela equipe é a Manuela Feliz e ela atualmente é 6º DAN de Taekwondo, como se cumprimenta um mestre em coreano?",
		options: [
			"KYOSANIM KIUNHÊ",
			"DJOKIONIM KIUNHÊ",
			"SABONIM KIUNHÊ",
			"KWANDJANIM KIUNHÊ"
		],
		answer: 2
	},
	{
		id: 2,
		type: "radio",
		text: "Qual é a ordem correta da hierarquia (maior para o menor) do Taekwondo?",
		options: [
			"Kwandjanim - Sabonim - Kyosanim - Djokionim",
			"Sabonim - Kwandjanim - Kyosanim - Djokionim",
			"Djokionim - Kyosanim - Sabonim - Kwandjanim",
			"Kwandjanim - Kyosanim - Sabonim - Djokionim"
		],
		answer: 0
	},
	{
		id: 3,
		type: "radio",
		text: "Qual é o significado da Faixa Amarela?",
		options: [
			"Céu e Luz",
			"Trovão e Vento",
			"Fogo e Ar",
			"Lago"
		],
		answer: 0
	},
	{
		id: 4,
		type: "radio",
		text: "Marque a alternativa FALSA em relação ao Poomsae.",
		options: [
			"Melhora a concentração",
			"Desenvolve o equilíbrio",
			"Melhora no paladar",
			"Aprimora a técnica"
		],
		answer: 2
	},
	{
		id: 5,
		type: "radio",
		text: "Assinale a alternativa referente ao PRÓXIMO movimento do Poomsae TAEGUK IL JANG (após o Joon-bi).",
		options: [
			"Defesa embaixo (Arae Makgo) para a esquerda",
			"Soco no meio (Momtong Jireugi)",
			"Defesa em cima (Olgul Makgo)",
			"Chute frontal (Ap Chagi)"
		],
		answer: 0
	},
	{
		id: 6,
		type: "radio",
		text: "Quantos movimentos possui o TAEGUK IL JANG?",
		options: [
			"16",
			"18",
			"20",
			"22"
		],
		answer: 2
	},
	{
		id: 7,
		type: "checkbox",
		text: "Marque quais SÃO as técnicas de Defesa e Ataque da Faixa Amarela (Duas respostas corretas).",
		options: [
			"Arae Makgo",
			"Momtong Jireugi",
			"Olgul Makgo",
			"Sonnal Mok Chigi"
		],
		answer: [0, 1]
	},
	{
		id: 8,
		type: "radio",
		text: "Qual é a tradução correta de MONTONG AN MAKGO?",
		options: [
			"Defesa para dentro com a mão contrária da perna",
			"Defesa embaixo",
			"Defesa em cima",
			"Soco no rosto"
		],
		answer: 0
	},
	{
		id: 9,
		type: "text",
		text: "Descreva a aplicação - AP SEOGI, ARAE MAKGO, AP SEOGI, MONTONG BANDAE JIREUGI."
	},
	{
		id: 10,
		type: "text",
		text: "Escreva a pronúncia correta: AP SEOGI, OELGUL MAKGI, DWIT BAL AP CHAGI, AP SEOGI, MONTONG BANDAE JIREUGI."
	},
	{
		id: 11,
		type: "text",
		text: "Descreva a aplicação - AP GUBI, ARAE MAKGO, AP GUBI, MONTONG BANDAE JIREUGI."
	},
	{
		id: 12,
		type: "checkbox",
		text: "Marque quais SÃO os chutes da Faixa Amarela (Duas respostas corretas).",
		options: [
			"Ap Chagi",
			"Dollyo Chagi",
			"Naeryo Chagi",
			"Bandal Chagi"
		],
		answer: [0, 1]
	},
	{
		id: 13,
		type: "text",
		text: "Descreva a aplicação - DWIT BAL, TIGO CHAGI."
	},
	{
		id: 14,
		type: "text",
		text: "Escreva a tradução - TTWIEO DWIT BAL, AP CHAGI."
	},
	{
		id: 15,
		type: "text",
		text: "Descreva a aplicação - AP BAL, AP CHAGO, DWIT BAL, AN CHAGI."
	},
	{
		id: 16,
		type: "text",
		text: "Escreva a pronúncia - AP BAL, MIREO CHAGO, DWIT BAL, BAKKAN CHAGI."
	},
	{
		id: 17,
		type: "radio",
		text: "Sambo Gyeorugi - Quantidade de Ataques:",
		options: [
			"1",
			"2",
			"3",
			"4"
		],
		answer: 3
	},
	{
		id: 18,
		type: "radio",
		text: "Movimentos do Sambo Gyeorugi:",
		options: [
			"1º ao 3º",
			"1º ao 4º",
			"1º ao 5º",
			"1º ao 6º"
		],
		answer: 2
	},
	{
		id: 19,
		type: "radio",
		text: "Duração da Luta:",
		options: [
			"02 rds/02 min",
			"03 rds/03 min",
			"03 rds/02 min",
			"02 rds/03 min"
		],
		answer: 2
	},
	{
		id: 20,
		type: "text",
		text: "Reflexão Pessoal sobre os benefícios e próximos objetivos no Taekwondo."
	}
];
//#endregion
//#region src/components/dashboard/ExamMirrorDialog.tsx
var import_jsx_runtime = require_jsx_runtime();
function ExamMirrorDialog({ exam, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:20:5",
		"data-prohibitions": "[editContent]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:21:7",
			"data-prohibitions": "[editContent]",
			asChild: true,
			children
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:22:7",
			"data-prohibitions": "[editContent]",
			className: "max-w-3xl max-h-[85vh] overflow-y-auto p-4 sm:p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
				"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:23:9",
				"data-prohibitions": "[editContent]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:24:11",
					"data-prohibitions": "[editContent]",
					className: "text-xl sm:text-2xl font-bold text-slate-800 border-b pb-4",
					children: [
						"Espelho da Prova - ",
						exam.studentName,
						" (",
						exam.targetBelt,
						")"
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:29:9",
				"data-prohibitions": "[editContent]",
				className: "space-y-6 pt-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:30:11",
						"data-prohibitions": "[editContent]",
						className: "flex justify-between items-center bg-indigo-50 p-4 sm:p-5 rounded-xl border border-indigo-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:31:13",
							"data-prohibitions": "[]",
							className: "font-bold text-indigo-900 text-base sm:text-lg",
							children: "Nota Final (Teórica):"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:34:13",
							"data-prohibitions": "[editContent]",
							className: "text-2xl sm:text-3xl font-black text-indigo-600",
							children: [exam.theoreticalScore || 0, "%"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:39:11",
						"data-prohibitions": "[]",
						className: "bg-amber-50 text-amber-800 p-4 rounded-lg text-sm font-medium border border-amber-200 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:40:13",
							"data-prohibitions": "[]",
							className: "flex h-8 w-8 items-center justify-center bg-amber-100 rounded-full shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:41:15",
								"data-prohibitions": "[editContent]",
								className: "h-5 w-5 text-amber-600"
							})
						}), "Esta prova já foi submetida e seu resultado é imutável. Modo Somente Leitura."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:46:11",
						"data-prohibitions": "[editContent]",
						className: "space-y-4",
						children: amarelaQuestions.map((q, idx) => {
							const ans = exam.theoreticalAnswers?.[q.id];
							let isCorrect = false;
							if (q.type === "radio") isCorrect = ans === q.answer;
							else if (q.type === "checkbox") isCorrect = Array.isArray(ans) && Array.isArray(q.answer) && ans.length === q.answer.length && ans.every((a) => q.answer.includes(a));
							else if (q.type === "text") isCorrect = !!ans;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:60:17",
								"data-prohibitions": "[editContent]",
								className: "border border-slate-200 rounded-xl p-4 sm:p-5 bg-white shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:64:19",
									"data-prohibitions": "[editContent]",
									className: "flex gap-3 mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:65:21",
										"data-prohibitions": "[editContent]",
										className: "mt-0.5",
										children: isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:67:25",
											"data-prohibitions": "[]",
											className: "bg-green-100 p-1 rounded-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:68:27",
												"data-prohibitions": "[editContent]",
												className: "w-4 h-4 text-green-600"
											})
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:71:25",
											"data-prohibitions": "[]",
											className: "bg-red-100 p-1 rounded-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
												"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:72:27",
												"data-prohibitions": "[editContent]",
												className: "w-4 h-4 text-red-600"
											})
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:76:21",
										"data-prohibitions": "[editContent]",
										className: "flex-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:77:23",
											"data-prohibitions": "[editContent]",
											className: "font-bold text-slate-800 text-sm sm:text-base leading-snug",
											children: [
												idx + 1,
												". ",
												q.text
											]
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:83:19",
									"data-prohibitions": "[editContent]",
									className: "pl-9 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:84:21",
										"data-prohibitions": "[editContent]",
										className: "bg-slate-50 p-3 rounded-lg border border-slate-100",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:85:23",
												"data-prohibitions": "[]",
												className: "text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block",
												children: "Sua Resposta:"
											}),
											q.type === "radio" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:89:25",
												"data-prohibitions": "[editContent]",
												className: `text-sm font-medium ${isCorrect ? "text-green-700" : "text-red-600"}`,
												children: ans !== void 0 ? q.options?.[ans] : "Não respondida"
											}),
											q.type === "checkbox" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:96:25",
												"data-prohibitions": "[editContent]",
												className: "list-disc pl-4 text-sm font-medium text-slate-700",
												children: Array.isArray(ans) && ans.length > 0 ? ans.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
													"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:99:31",
													"data-prohibitions": "[editContent]",
													className: isCorrect ? "text-green-700" : "text-red-600",
													children: q.options?.[a]
												}, a)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
													"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:104:29",
													"data-prohibitions": "[]",
													className: "text-red-600 list-none",
													children: "Não respondida"
												})
											}),
											q.type === "text" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:109:25",
												"data-prohibitions": "[editContent]",
												className: "text-sm font-medium text-slate-700 whitespace-pre-wrap",
												children: ans || "Não respondida"
											})
										]
									}), !isCorrect && q.type !== "text" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:116:23",
										"data-prohibitions": "[editContent]",
										className: "bg-green-50 p-3 rounded-lg border border-green-100",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:117:25",
												"data-prohibitions": "[]",
												className: "text-xs font-bold text-green-700 uppercase tracking-wider mb-1 block",
												children: "Gabarito Correto:"
											}),
											q.type === "radio" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:121:27",
												"data-prohibitions": "[editContent]",
												className: "text-sm font-medium text-green-800",
												children: q.options?.[q.answer]
											}),
											q.type === "checkbox" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:126:27",
												"data-prohibitions": "[editContent]",
												className: "list-disc pl-4 text-sm font-medium text-green-800",
												children: q.answer.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
													"data-uid": "src/components/dashboard/ExamMirrorDialog.tsx:128:31",
													"data-prohibitions": "[editContent]",
													children: q.options?.[a]
												}, a))
											})
										]
									})]
								})]
							}, q.id);
						})
					})
				]
			})]
		})]
	});
}
//#endregion
export { amarelaQuestions as n, ExamMirrorDialog as t };

//# sourceMappingURL=ExamMirrorDialog-DefOE5OY.js.map