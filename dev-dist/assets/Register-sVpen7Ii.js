import { l as require_jsx_runtime, p as __toESM, t as Button, u as require_react } from "./button-CtkNwNeZ.js";
import "./react-dom-8z5fKEq3.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-CpyKmNLb.js";
import { t as UserPlus } from "./user-plus-Di2gKBM8.js";
import "./es2015-Kb3NUjie.js";
import { n as Label } from "./dist-DZv4aKvl.js";
import { L as useNavigate, M as useAppStore, N as toast, P as Link, c as CardDescription, d as CardTitle, f as logo_atkdgv_2022_ed746_default, l as CardFooter, o as Card, s as CardContent, u as CardHeader, w as Input } from "./index-DAB9nMuV.js";
//#region src/pages/Register.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function Register() {
	const navigate = useNavigate();
	const { registerUser } = useAppStore();
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [profile, setProfile] = (0, import_react.useState)("student");
	const handleRegister = (e) => {
		e.preventDefault();
		setIsLoading(true);
		setTimeout(() => {
			const success = registerUser({
				name,
				email,
				password,
				role: profile === "responsavel" ? "student" : profile
			});
			setIsLoading(false);
			if (success) {
				toast({
					title: "Conta criada!",
					description: "Você já pode acessar o portal."
				});
				navigate("/");
			} else toast({
				title: "Erro",
				description: "Usuário já cadastrado.",
				variant: "destructive"
			});
		}, 1e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/pages/Register.tsx:58:5",
		"data-prohibitions": "[editContent]",
		className: "min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4 py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/Register.tsx:59:7",
			"data-prohibitions": "[editContent]",
			className: "w-full max-w-lg space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/Register.tsx:60:9",
				"data-prohibitions": "[]",
				className: "flex flex-col items-center space-y-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					"data-uid": "src/pages/Register.tsx:61:11",
					"data-prohibitions": "[]",
					to: "/",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						"data-uid": "src/pages/Register.tsx:62:13",
						"data-prohibitions": "[editContent]",
						src: logo_atkdgv_2022_ed746_default,
						alt: "ATK DGV Logo",
						className: "h-24 w-auto object-contain drop-shadow-md transition-transform hover:scale-105 duration-300"
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/pages/Register.tsx:70:9",
				"data-prohibitions": "[editContent]",
				className: "border-2 shadow-lg bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/75",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/pages/Register.tsx:71:11",
					"data-prohibitions": "[]",
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/pages/Register.tsx:72:13",
						"data-prohibitions": "[]",
						className: "text-2xl text-center",
						children: "Criar Nova Conta"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/pages/Register.tsx:73:13",
						"data-prohibitions": "[]",
						className: "text-center",
						children: "Preencha os dados abaixo para se cadastrar na ATK DGV"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					"data-uid": "src/pages/Register.tsx:77:11",
					"data-prohibitions": "[editContent]",
					onSubmit: handleRegister,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						"data-uid": "src/pages/Register.tsx:78:13",
						"data-prohibitions": "[]",
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Register.tsx:79:15",
								"data-prohibitions": "[]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									"data-uid": "src/pages/Register.tsx:80:17",
									"data-prohibitions": "[]",
									htmlFor: "name",
									children: "Nome Completo"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									"data-uid": "src/pages/Register.tsx:81:17",
									"data-prohibitions": "[editContent]",
									id: "name",
									value: name,
									onChange: (e) => setName(e.target.value),
									placeholder: "Seu nome completo",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Register.tsx:90:15",
								"data-prohibitions": "[]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									"data-uid": "src/pages/Register.tsx:91:17",
									"data-prohibitions": "[]",
									htmlFor: "email",
									children: "E-mail"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									"data-uid": "src/pages/Register.tsx:92:17",
									"data-prohibitions": "[editContent]",
									id: "email",
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "seu@email.com",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Register.tsx:102:15",
								"data-prohibitions": "[]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									"data-uid": "src/pages/Register.tsx:103:17",
									"data-prohibitions": "[]",
									htmlFor: "profile",
									children: "Perfil de Usuário"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									"data-uid": "src/pages/Register.tsx:104:17",
									"data-prohibitions": "[]",
									value: profile,
									onValueChange: setProfile,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										"data-uid": "src/pages/Register.tsx:105:19",
										"data-prohibitions": "[]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
											"data-uid": "src/pages/Register.tsx:106:21",
											"data-prohibitions": "[editContent]",
											placeholder: "Selecione um perfil"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
										"data-uid": "src/pages/Register.tsx:108:19",
										"data-prohibitions": "[]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											"data-uid": "src/pages/Register.tsx:109:21",
											"data-prohibitions": "[]",
											value: "student",
											children: "Aluno"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											"data-uid": "src/pages/Register.tsx:110:21",
											"data-prohibitions": "[]",
											value: "responsavel",
											children: "Responsável"
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Register.tsx:115:15",
								"data-prohibitions": "[]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									"data-uid": "src/pages/Register.tsx:116:17",
									"data-prohibitions": "[]",
									htmlFor: "password",
									children: "Senha"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									"data-uid": "src/pages/Register.tsx:117:17",
									"data-prohibitions": "[editContent]",
									id: "password",
									type: "password",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									required: true
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardFooter, {
						"data-uid": "src/pages/Register.tsx:126:13",
						"data-prohibitions": "[editContent]",
						className: "flex flex-col space-y-4 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							"data-uid": "src/pages/Register.tsx:127:15",
							"data-prohibitions": "[editContent]",
							type: "submit",
							className: "w-full",
							disabled: isLoading,
							children: isLoading ? "Criando conta..." : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
								"data-uid": "src/pages/Register.tsx:132:21",
								"data-prohibitions": "[editContent]",
								className: "mr-2 h-4 w-4"
							}), " Cadastrar"] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/Register.tsx:136:15",
							"data-prohibitions": "[]",
							className: "text-center text-sm text-muted-foreground",
							children: [
								"Já possui uma conta?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									"data-uid": "src/pages/Register.tsx:138:17",
									"data-prohibitions": "[]",
									to: "/",
									className: "font-medium text-primary hover:underline",
									children: "Faça login"
								})
							]
						})]
					})]
				})]
			})]
		})
	});
}
//#endregion
export { Register as default };

//# sourceMappingURL=Register-sVpen7Ii.js.map