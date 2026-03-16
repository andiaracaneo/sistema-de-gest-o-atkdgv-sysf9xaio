import { l as require_jsx_runtime, t as Button } from "./button-CtkNwNeZ.js";
import "./react-dom-8z5fKEq3.js";
import { t as ChevronRight } from "./chevron-right-DowCSqxp.js";
import { E as Users, L as useNavigate, M as useAppStore, O as LayoutDashboard, o as Card, s as CardContent } from "./index-ngk8hiu5.js";
import { t as Progress } from "./progress-CSsOb8ys.js";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-COetMihM.js";
//#region src/pages/FamilyDashboard.tsx
var import_jsx_runtime = require_jsx_runtime();
function FamilyDashboard() {
	const { user, users, loginWithId } = useAppStore();
	const navigate = useNavigate();
	if (!user) return null;
	const familyMembers = users.filter((u) => u.email === user.email && u.role === "student");
	if (familyMembers.length <= 1) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/FamilyDashboard.tsx:20:7",
		"data-prohibitions": "[]",
		className: "p-8 text-center flex flex-col items-center justify-center min-h-[400px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
				"data-uid": "src/pages/FamilyDashboard.tsx:21:9",
				"data-prohibitions": "[editContent]",
				className: "w-16 h-16 text-slate-300 mb-4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/FamilyDashboard.tsx:22:9",
				"data-prohibitions": "[]",
				className: "text-xl font-bold text-slate-700",
				children: "Acesso Restrito"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-uid": "src/pages/FamilyDashboard.tsx:23:9",
				"data-prohibitions": "[]",
				className: "text-muted-foreground mt-2 max-w-md",
				children: "O Painel Familiar está disponível apenas para contas (responsáveis) com múltiplos perfis de alunos vinculados ao mesmo e-mail."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				"data-uid": "src/pages/FamilyDashboard.tsx:27:9",
				"data-prohibitions": "[]",
				variant: "outline",
				className: "mt-6 gap-2",
				onClick: () => navigate("/dashboard"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, {
					"data-uid": "src/pages/FamilyDashboard.tsx:28:11",
					"data-prohibitions": "[editContent]",
					className: "w-4 h-4"
				}), " Voltar ao Início"]
			})
		]
	});
	const handleAccessProfile = (id) => {
		loginWithId(id);
		navigate("/dashboard");
	};
	const allAreas = [
		"Poomsae",
		"Chute",
		"Defesa",
		"Sambô",
		"Geral"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/FamilyDashboard.tsx:42:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6 max-w-5xl mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/FamilyDashboard.tsx:43:7",
				"data-prohibitions": "[]",
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
					"data-uid": "src/pages/FamilyDashboard.tsx:44:9",
					"data-prohibitions": "[editContent]",
					className: "w-8 h-8 text-primary"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					"data-uid": "src/pages/FamilyDashboard.tsx:45:9",
					"data-prohibitions": "[]",
					className: "text-2xl font-bold tracking-tight",
					children: "Visão Familiar"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-uid": "src/pages/FamilyDashboard.tsx:47:7",
				"data-prohibitions": "[]",
				className: "text-muted-foreground",
				children: "Acompanhe de forma unificada o progresso, exames e avaliações de todos os alunos sob sua responsabilidade."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/FamilyDashboard.tsx:52:7",
				"data-prohibitions": "[editContent]",
				className: "grid gap-6 md:grid-cols-2",
				children: familyMembers.map((member) => {
					const completed = allAreas.filter((a) => member.gamification?.evaluations[a]).length;
					const progress = completed / 5 * 100;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						"data-uid": "src/pages/FamilyDashboard.tsx:58:13",
						"data-prohibitions": "[editContent]",
						className: `overflow-hidden transition-all hover:shadow-md ${user.id === member.id ? "border-primary ring-1 ring-primary/20" : ""}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							"data-uid": "src/pages/FamilyDashboard.tsx:62:15",
							"data-prohibitions": "[editContent]",
							className: "p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-uid": "src/pages/FamilyDashboard.tsx:63:17",
									"data-prohibitions": "[editContent]",
									className: "flex items-start justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/FamilyDashboard.tsx:64:19",
										"data-prohibitions": "[editContent]",
										className: "flex items-center gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
											"data-uid": "src/pages/FamilyDashboard.tsx:65:21",
											"data-prohibitions": "[editContent]",
											className: "h-16 w-16 border-2 border-slate-100",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, {
												"data-uid": "src/pages/FamilyDashboard.tsx:66:23",
												"data-prohibitions": "[editContent]",
												src: member.avatar || `https://img.usecurling.com/ppl/thumbnail?seed=${member.id}`
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
												"data-uid": "src/pages/FamilyDashboard.tsx:72:23",
												"data-prohibitions": "[editContent]",
												children: member.name.substring(0, 2)
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/FamilyDashboard.tsx:74:21",
											"data-prohibitions": "[editContent]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												"data-uid": "src/pages/FamilyDashboard.tsx:75:23",
												"data-prohibitions": "[editContent]",
												className: "font-bold text-lg leading-tight",
												children: member.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-uid": "src/pages/FamilyDashboard.tsx:76:23",
												"data-prohibitions": "[editContent]",
												className: "text-sm text-muted-foreground flex flex-wrap gap-2 items-center mt-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"data-uid": "src/pages/FamilyDashboard.tsx:77:25",
													"data-prohibitions": "[editContent]",
													className: "bg-slate-100 px-2 py-0.5 rounded text-xs font-medium text-slate-700 border border-slate-200",
													children: member.belt
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													"data-uid": "src/pages/FamilyDashboard.tsx:80:25",
													"data-prohibitions": "[editContent]",
													className: "text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100",
													children: ["Nível ", member.gamification?.level || 1]
												})]
											})]
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/FamilyDashboard.tsx:88:17",
									"data-prohibitions": "[editContent]",
									className: "mt-6 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/FamilyDashboard.tsx:89:19",
										"data-prohibitions": "[editContent]",
										className: "flex justify-between text-sm font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"data-uid": "src/pages/FamilyDashboard.tsx:90:21",
											"data-prohibitions": "[]",
											className: "text-slate-600",
											children: "Áreas para Nova Faixa"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											"data-uid": "src/pages/FamilyDashboard.tsx:91:21",
											"data-prohibitions": "[editContent]",
											className: "text-primary",
											children: [completed, " / 5"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
										"data-uid": "src/pages/FamilyDashboard.tsx:93:19",
										"data-prohibitions": "[editContent]",
										value: progress,
										className: "h-2 bg-slate-100 [&>div]:bg-primary"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									"data-uid": "src/pages/FamilyDashboard.tsx:96:17",
									"data-prohibitions": "[editContent]",
									className: "w-full mt-6 gap-2",
									variant: user.id === member.id ? "secondary" : "default",
									onClick: () => handleAccessProfile(member.id),
									disabled: user.id === member.id,
									children: [user.id === member.id ? "Perfil Ativo" : "Acessar Perfil Completo", user.id !== member.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
										"data-uid": "src/pages/FamilyDashboard.tsx:103:45",
										"data-prohibitions": "[editContent]",
										className: "w-4 h-4"
									})]
								})
							]
						})
					}, member.id);
				})
			})
		]
	});
}
//#endregion
export { FamilyDashboard as default };

//# sourceMappingURL=FamilyDashboard-D7jFOR4J.js.map