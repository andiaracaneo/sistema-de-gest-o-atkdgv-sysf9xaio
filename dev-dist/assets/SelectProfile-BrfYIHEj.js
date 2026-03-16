import { l as require_jsx_runtime, t as Button } from "./button-CtkNwNeZ.js";
import "./react-dom-8z5fKEq3.js";
import { F as Navigate, I as useLocation, L as useNavigate, M as useAppStore, N as toast, o as Card, s as CardContent } from "./index-ngk8hiu5.js";
import { t as Badge } from "./badge-C_w-cYjv.js";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-COetMihM.js";
//#region src/pages/SelectProfile.tsx
var import_jsx_runtime = require_jsx_runtime();
function SelectProfile() {
	const { state } = useLocation();
	const navigate = useNavigate();
	const { users, loginWithId, user, logout } = useAppStore();
	const email = state?.email || user?.email;
	if (!email) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		"data-uid": "src/pages/SelectProfile.tsx:17:12",
		"data-prohibitions": "[editContent]",
		to: "/",
		replace: true
	});
	const accounts = users.filter((u) => u.email === email);
	if (accounts.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		"data-uid": "src/pages/SelectProfile.tsx:23:12",
		"data-prohibitions": "[editContent]",
		to: "/",
		replace: true
	});
	if (accounts.length === 1 && !user) {
		loginWithId(accounts[0].id);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
			"data-uid": "src/pages/SelectProfile.tsx:28:12",
			"data-prohibitions": "[editContent]",
			to: "/dashboard",
			replace: true
		});
	}
	const handleSelect = (id) => {
		const res = loginWithId(id);
		if (res.success) navigate("/dashboard");
		else toast({
			title: "Acesso Restrito",
			description: res.error || "Não foi possível acessar o perfil.",
			variant: "destructive"
		});
	};
	const handleBack = () => {
		if (user) navigate("/dashboard");
		else navigate("/");
	};
	const handleLogout = () => {
		logout();
		navigate("/");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/SelectProfile.tsx:58:5",
		"data-prohibitions": "[editContent]",
		className: "min-h-screen flex items-center justify-center bg-slate-100 relative overflow-hidden py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-uid": "src/pages/SelectProfile.tsx:59:7",
			"data-prohibitions": "[]",
			className: "absolute inset-0 z-0 opacity-10 bg-[url('https://img.usecurling.com/p/1200/800?q=martial%20arts&color=blue')] bg-cover bg-center mix-blend-multiply"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/SelectProfile.tsx:61:7",
			"data-prohibitions": "[editContent]",
			className: "z-10 w-full max-w-4xl p-4 animate-fade-in-up",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/SelectProfile.tsx:62:9",
					"data-prohibitions": "[]",
					className: "flex flex-col items-center mb-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							"data-uid": "src/pages/SelectProfile.tsx:63:11",
							"data-prohibitions": "[editContent]",
							src: "https://img.usecurling.com/i?q=taekwondo&color=blue",
							alt: "ATKDGV Logo",
							className: "h-24 mb-4 drop-shadow-md",
							crossOrigin: "anonymous"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							"data-uid": "src/pages/SelectProfile.tsx:69:11",
							"data-prohibitions": "[]",
							className: "text-3xl font-bold text-center text-slate-800 tracking-tight",
							children: "Selecionar Perfil"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-uid": "src/pages/SelectProfile.tsx:72:11",
							"data-prohibitions": "[]",
							className: "text-slate-600 text-center mt-2",
							children: "Selecione qual conta você deseja acessar"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/pages/SelectProfile.tsx:77:9",
					"data-prohibitions": "[editContent]",
					className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6",
					children: accounts.map((acc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						"data-uid": "src/pages/SelectProfile.tsx:79:13",
						"data-prohibitions": "[editContent]",
						className: `cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg ${user?.id === acc.id ? "border-primary ring-2 ring-primary/20 bg-primary/5" : "hover:border-primary/50"}`,
						onClick: () => handleSelect(acc.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							"data-uid": "src/pages/SelectProfile.tsx:88:15",
							"data-prohibitions": "[editContent]",
							className: "p-6 flex flex-col items-center text-center space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
								"data-uid": "src/pages/SelectProfile.tsx:89:17",
								"data-prohibitions": "[editContent]",
								className: "h-24 w-24 border-4 border-white shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, {
									"data-uid": "src/pages/SelectProfile.tsx:90:19",
									"data-prohibitions": "[editContent]",
									src: acc.avatar || `https://img.usecurling.com/ppl/thumbnail?seed=${acc.id}`
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
									"data-uid": "src/pages/SelectProfile.tsx:93:19",
									"data-prohibitions": "[editContent]",
									className: "text-2xl bg-primary text-primary-foreground",
									children: acc.name.substring(0, 2).toUpperCase()
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/SelectProfile.tsx:97:17",
								"data-prohibitions": "[editContent]",
								className: "space-y-2 w-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									"data-uid": "src/pages/SelectProfile.tsx:98:19",
									"data-prohibitions": "[editContent]",
									className: "font-bold text-lg leading-tight line-clamp-2",
									title: acc.name,
									children: acc.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/SelectProfile.tsx:101:19",
									"data-prohibitions": "[editContent]",
									className: "flex flex-wrap items-center justify-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											"data-uid": "src/pages/SelectProfile.tsx:102:21",
											"data-prohibitions": "[editContent]",
											variant: "secondary",
											className: "text-[10px]",
											children: acc.role === "student" ? "Aluno" : acc.role === "teacher" ? "Professor" : "Gestor"
										}),
										acc.belt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											"data-uid": "src/pages/SelectProfile.tsx:110:23",
											"data-prohibitions": "[editContent]",
											variant: "outline",
											className: "text-[10px]",
											children: acc.belt
										}),
										user?.id === acc.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											"data-uid": "src/pages/SelectProfile.tsx:115:23",
											"data-prohibitions": "[]",
											className: "bg-green-500 text-white border-green-500 text-[10px]",
											children: "Sessão Atual"
										})
									]
								})]
							})]
						})
					}, acc.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/SelectProfile.tsx:126:9",
					"data-prohibitions": "[editContent]",
					className: "mt-12 flex items-center justify-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						"data-uid": "src/pages/SelectProfile.tsx:127:11",
						"data-prohibitions": "[]",
						variant: "outline",
						onClick: handleBack,
						className: "min-w-[120px]",
						children: "Voltar"
					}), user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						"data-uid": "src/pages/SelectProfile.tsx:131:13",
						"data-prohibitions": "[]",
						variant: "ghost",
						onClick: handleLogout,
						className: "text-red-600 hover:text-red-700 hover:bg-red-50",
						children: "Sair do Sistema"
					})]
				})
			]
		})]
	});
}
//#endregion
export { SelectProfile as default };

//# sourceMappingURL=SelectProfile-BrfYIHEj.js.map