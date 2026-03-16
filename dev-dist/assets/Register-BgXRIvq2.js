import { d as require_jsx_runtime, f as require_react, h as __toESM, i as validateCPF, r as formatCPF, t as Button } from "./button-aGNdR3KN.js";
import "./react-dom-CJryXle7.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DZfD9PMh.js";
import { t as UserPlus } from "./user-plus-2JAQmbvb.js";
import "./es2015-BrJABBFb.js";
import { n as Label } from "./dist-CWG4qvS1.js";
import { L as useNavigate, M as useAppStore, N as toast, P as Link, c as CardDescription, d as CardTitle, f as logo_atkdgv_2022_ed746_default, l as CardFooter, o as Card, s as CardContent, u as CardHeader, w as Input } from "./index-Bhi1Z6hz.js";
//#region src/pages/Register.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var academies = [
	"Manuela Feliz - Academia de Taekwondo (Centro, Vitória)",
	"WS Taekwondo (Santo Antônio, Vitória)",
	"Espaço Combate (Presidente Médici, Cariacica)",
	"CT Pantera Negra (Jardim Carapina, Serra)",
	"Centro Educacional Agostiniano (Centro, Vitória)"
];
var kidsBelts = [
	"Kids Branca",
	"Kids Amarela",
	"Kids Verde",
	"Kids Azul",
	"Kids Vermelha"
];
var regularBelts = [
	"Faixa branca",
	"Faixa amarela",
	"Faixa Amarela ponta verde",
	"Faixa verde",
	"Faixa verde ponta azul",
	"Faixa azul",
	"Faixa azul ponta vermelha",
	"Faixa vermelha",
	"Faixa vermelha ponta preta",
	"Faixa candidato a faixa preta",
	"Faixa Preta 1ºDan",
	"Faixa Preta 2ºDan",
	"Faixa Preta 3ºDan",
	"Faixa Preta 4ºDan",
	"Faixa Preta 5ºDan"
];
function InputField({ label, id, required, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Register.tsx:58:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
			"data-uid": "src/pages/Register.tsx:59:7",
			"data-prohibitions": "[editContent]",
			htmlFor: id,
			children: [
				label,
				" ",
				required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-uid": "src/pages/Register.tsx:60:30",
					"data-prohibitions": "[]",
					className: "text-destructive",
					children: "*"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			"data-uid": "src/pages/Register.tsx:62:7",
			"data-prohibitions": "[editContent]",
			id,
			required,
			...props
		})]
	});
}
function Register() {
	const navigate = useNavigate();
	const { registerUser, instructors, users } = useAppStore();
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const [f, setF] = (0, import_react.useState)({
		name: "",
		email: "",
		password: "",
		profile: "",
		cpf: "",
		rg: "",
		birthDate: "",
		address: "",
		addressNumber: "",
		neighborhood: "",
		city: "",
		zipCode: "",
		mentor: "",
		team: "",
		belt: ""
	});
	const age = (0, import_react.useMemo)(() => {
		if (!f.birthDate) return null;
		const [year, month, day] = f.birthDate.split("-").map(Number);
		if (!year || !month || !day) return null;
		const dob = new Date(year, month - 1, day);
		const today = /* @__PURE__ */ new Date();
		let a = today.getFullYear() - dob.getFullYear();
		const m = today.getMonth() - dob.getMonth();
		if (m < 0 || m === 0 && today.getDate() < dob.getDate()) a--;
		return a;
	}, [f.birthDate]);
	const availableBelts = (0, import_react.useMemo)(() => {
		if (age === null) return [];
		if (age >= 3 && age <= 6) return kidsBelts;
		if (age >= 7) return regularBelts;
		return [];
	}, [age]);
	const handleChange = (field, value) => {
		setF((prev) => {
			const next = {
				...prev,
				[field]: value
			};
			if (field === "birthDate") next.belt = "";
			if (field === "profile") {
				next.name = "";
				if (value === "teacher") next.mentor = "";
			}
			return next;
		});
	};
	const handleRegister = (e) => {
		e.preventDefault();
		if (!f.profile) {
			toast({
				title: "Atenção",
				description: "Por favor, selecione o Perfil de Usuário.",
				variant: "destructive"
			});
			return;
		}
		if (!f.name || !f.birthDate || !f.email || !f.cpf || !f.rg || !f.password) {
			toast({
				title: "Atenção",
				description: "Por favor, preencha todos os campos obrigatórios (Dados Pessoais e Senha).",
				variant: "destructive"
			});
			return;
		}
		if (f.profile === "student" && (!f.team || !f.belt || !f.mentor)) {
			toast({
				title: "Atenção",
				description: "Alunos devem selecionar Academia, Faixa e Professor Responsável.",
				variant: "destructive"
			});
			return;
		}
		if (!validateCPF(f.cpf)) {
			toast({
				title: "Atenção",
				description: "Por favor, insira um CPF válido.",
				variant: "destructive"
			});
			return;
		}
		if (f.profile === "teacher") {
			if (users.some((u) => (u.role === "teacher" || u.role === "master") && u.name === f.name && u.status !== "rejected")) {
				toast({
					title: "Erro",
					description: "Este professor já possui um cadastro ativo no sistema.",
					variant: "destructive"
				});
				return;
			}
		}
		setIsLoading(true);
		setTimeout(() => {
			const success = registerUser({
				...f,
				belt: f.belt,
				role: f.profile
			});
			setIsLoading(false);
			if (success) {
				toast({
					title: "Conta criada!",
					description: "Você já pode acessar o portal."
				});
				navigate("/dashboard");
			} else toast({
				title: "Erro",
				description: "Usuário já cadastrado.",
				variant: "destructive"
			});
		}, 1e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/pages/Register.tsx:198:5",
		"data-prohibitions": "[editContent]",
		className: "min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4 py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/Register.tsx:199:7",
			"data-prohibitions": "[editContent]",
			className: "w-full max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				"data-uid": "src/pages/Register.tsx:200:9",
				"data-prohibitions": "[]",
				to: "/",
				className: "flex flex-col items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					"data-uid": "src/pages/Register.tsx:201:11",
					"data-prohibitions": "[editContent]",
					src: logo_atkdgv_2022_ed746_default,
					alt: "ATK DGV Logo",
					className: "h-24 w-auto object-contain drop-shadow-md transition-transform hover:scale-105 duration-300"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/pages/Register.tsx:208:9",
				"data-prohibitions": "[editContent]",
				className: "border-2 shadow-lg bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/75",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/pages/Register.tsx:209:11",
					"data-prohibitions": "[]",
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/pages/Register.tsx:210:13",
						"data-prohibitions": "[]",
						className: "text-2xl text-center",
						children: "Criar Nova Conta"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/pages/Register.tsx:211:13",
						"data-prohibitions": "[]",
						className: "text-center",
						children: "Preencha os dados abaixo para se cadastrar na ATK DGV"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					"data-uid": "src/pages/Register.tsx:215:11",
					"data-prohibitions": "[editContent]",
					onSubmit: handleRegister,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						"data-uid": "src/pages/Register.tsx:216:13",
						"data-prohibitions": "[editContent]",
						className: "space-y-6 max-h-[60vh] overflow-y-auto pr-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Register.tsx:217:15",
								"data-prohibitions": "[]",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									"data-uid": "src/pages/Register.tsx:218:17",
									"data-prohibitions": "[]",
									className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
									children: "Tipo de Conta"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-uid": "src/pages/Register.tsx:221:17",
									"data-prohibitions": "[]",
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/Register.tsx:222:19",
										"data-prohibitions": "[]",
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
											"data-uid": "src/pages/Register.tsx:223:21",
											"data-prohibitions": "[]",
											htmlFor: "profile",
											children: ["Perfil de Usuário ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"data-uid": "src/pages/Register.tsx:224:41",
												"data-prohibitions": "[]",
												className: "text-destructive",
												children: "*"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											"data-uid": "src/pages/Register.tsx:226:21",
											"data-prohibitions": "[]",
											value: f.profile,
											onValueChange: (v) => handleChange("profile", v),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
												"data-uid": "src/pages/Register.tsx:227:23",
												"data-prohibitions": "[]",
												id: "profile",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
													"data-uid": "src/pages/Register.tsx:228:25",
													"data-prohibitions": "[editContent]",
													placeholder: "Selecione..."
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
												"data-uid": "src/pages/Register.tsx:230:23",
												"data-prohibitions": "[]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													"data-uid": "src/pages/Register.tsx:231:25",
													"data-prohibitions": "[]",
													value: "student",
													children: "Aluno"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													"data-uid": "src/pages/Register.tsx:232:25",
													"data-prohibitions": "[]",
													value: "teacher",
													children: "Professor"
												})]
											})]
										})]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Register.tsx:239:15",
								"data-prohibitions": "[editContent]",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									"data-uid": "src/pages/Register.tsx:240:17",
									"data-prohibitions": "[]",
									className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
									children: "Dados Pessoais"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Register.tsx:243:17",
									"data-prohibitions": "[editContent]",
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [
										f.profile === "teacher" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Register.tsx:245:21",
											"data-prohibitions": "[editContent]",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
												"data-uid": "src/pages/Register.tsx:246:23",
												"data-prohibitions": "[]",
												htmlFor: "name",
												children: ["Nome completo do professor ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"data-uid": "src/pages/Register.tsx:247:52",
													"data-prohibitions": "[]",
													className: "text-destructive",
													children: "*"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												"data-uid": "src/pages/Register.tsx:249:23",
												"data-prohibitions": "[editContent]",
												value: f.name,
												onValueChange: (v) => handleChange("name", v),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													"data-uid": "src/pages/Register.tsx:250:25",
													"data-prohibitions": "[]",
													id: "name",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
														"data-uid": "src/pages/Register.tsx:251:27",
														"data-prohibitions": "[editContent]",
														placeholder: "Selecione seu nome..."
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
													"data-uid": "src/pages/Register.tsx:253:25",
													"data-prohibitions": "[editContent]",
													children: instructors.map((inst) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														"data-uid": "src/pages/Register.tsx:255:29",
														"data-prohibitions": "[editContent]",
														value: inst,
														children: inst
													}, inst))
												})]
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:263:21",
											"data-prohibitions": "[editContent]",
											label: "Nome Completo",
											id: "name",
											value: f.name,
											onChange: (e) => handleChange("name", e.target.value),
											required: true,
											disabled: !f.profile,
											placeholder: !f.profile ? "Selecione o perfil primeiro" : ""
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:273:19",
											"data-prohibitions": "[editContent]",
											label: "E-mail",
											id: "email",
											type: "email",
											value: f.email,
											onChange: (e) => handleChange("email", e.target.value),
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:281:19",
											"data-prohibitions": "[editContent]",
											label: "Data de Nascimento",
											id: "birthDate",
											type: "date",
											value: f.birthDate,
											onChange: (e) => handleChange("birthDate", e.target.value),
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:289:19",
											"data-prohibitions": "[editContent]",
											label: "CPF",
											id: "cpf",
											value: f.cpf,
											onChange: (e) => handleChange("cpf", formatCPF(e.target.value)),
											placeholder: "000.000.000-00",
											maxLength: 14,
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:298:19",
											"data-prohibitions": "[editContent]",
											label: "RG",
											id: "rg",
											value: f.rg,
											onChange: (e) => handleChange("rg", e.target.value),
											placeholder: "Apenas números ou formato do estado",
											required: true
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Register.tsx:309:15",
								"data-prohibitions": "[]",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									"data-uid": "src/pages/Register.tsx:310:17",
									"data-prohibitions": "[]",
									className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
									children: "Endereço"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Register.tsx:313:17",
									"data-prohibitions": "[]",
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											"data-uid": "src/pages/Register.tsx:314:19",
											"data-prohibitions": "[]",
											className: "md:col-span-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
												"data-uid": "src/pages/Register.tsx:315:21",
												"data-prohibitions": "[editContent]",
												label: "Rua",
												id: "address",
												value: f.address,
												onChange: (e) => handleChange("address", e.target.value),
												required: true
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:323:19",
											"data-prohibitions": "[editContent]",
											label: "Número",
											id: "addressNumber",
											value: f.addressNumber,
											onChange: (e) => handleChange("addressNumber", e.target.value),
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:330:19",
											"data-prohibitions": "[editContent]",
											label: "Bairro",
											id: "neighborhood",
											value: f.neighborhood,
											onChange: (e) => handleChange("neighborhood", e.target.value),
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:337:19",
											"data-prohibitions": "[editContent]",
											label: "Cidade",
											id: "city",
											value: f.city,
											onChange: (e) => handleChange("city", e.target.value),
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:344:19",
											"data-prohibitions": "[editContent]",
											label: "CEP",
											id: "zipCode",
											value: f.zipCode,
											onChange: (e) => handleChange("zipCode", e.target.value),
											placeholder: "00000-000",
											required: true
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Register.tsx:355:15",
								"data-prohibitions": "[editContent]",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									"data-uid": "src/pages/Register.tsx:356:17",
									"data-prohibitions": "[]",
									className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
									children: "Informações da Academia"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Register.tsx:359:17",
									"data-prohibitions": "[editContent]",
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [
										f.profile === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Register.tsx:361:21",
											"data-prohibitions": "[editContent]",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
												"data-uid": "src/pages/Register.tsx:362:23",
												"data-prohibitions": "[]",
												htmlFor: "mentor",
												children: ["Professor Responsável ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"data-uid": "src/pages/Register.tsx:363:47",
													"data-prohibitions": "[]",
													className: "text-destructive",
													children: "*"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												"data-uid": "src/pages/Register.tsx:365:23",
												"data-prohibitions": "[editContent]",
												value: f.mentor,
												onValueChange: (v) => handleChange("mentor", v),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													"data-uid": "src/pages/Register.tsx:366:25",
													"data-prohibitions": "[]",
													id: "mentor",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
														"data-uid": "src/pages/Register.tsx:367:27",
														"data-prohibitions": "[editContent]",
														placeholder: "Selecione..."
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
													"data-uid": "src/pages/Register.tsx:369:25",
													"data-prohibitions": "[editContent]",
													children: instructors.map((inst) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														"data-uid": "src/pages/Register.tsx:371:29",
														"data-prohibitions": "[editContent]",
														value: inst,
														children: inst
													}, inst))
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Register.tsx:380:19",
											"data-prohibitions": "[editContent]",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
												"data-uid": "src/pages/Register.tsx:381:21",
												"data-prohibitions": "[editContent]",
												htmlFor: "team",
												children: [
													"Academia / Unidade",
													" ",
													f.profile === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"data-uid": "src/pages/Register.tsx:383:51",
														"data-prohibitions": "[]",
														className: "text-destructive",
														children: "*"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												"data-uid": "src/pages/Register.tsx:385:21",
												"data-prohibitions": "[editContent]",
												value: f.team,
												onValueChange: (v) => handleChange("team", v),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													"data-uid": "src/pages/Register.tsx:386:23",
													"data-prohibitions": "[]",
													id: "team",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
														"data-uid": "src/pages/Register.tsx:387:25",
														"data-prohibitions": "[editContent]",
														placeholder: "Selecione..."
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
													"data-uid": "src/pages/Register.tsx:389:23",
													"data-prohibitions": "[editContent]",
													children: academies.map((ac) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														"data-uid": "src/pages/Register.tsx:391:27",
														"data-prohibitions": "[editContent]",
														value: ac,
														children: ac
													}, ac))
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Register.tsx:399:19",
											"data-prohibitions": "[editContent]",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
												"data-uid": "src/pages/Register.tsx:400:21",
												"data-prohibitions": "[editContent]",
												htmlFor: "belt",
												children: [
													"Graduação / Faixa Atual",
													" ",
													f.profile === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"data-uid": "src/pages/Register.tsx:402:51",
														"data-prohibitions": "[]",
														className: "text-destructive",
														children: "*"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												"data-uid": "src/pages/Register.tsx:404:21",
												"data-prohibitions": "[editContent]",
												disabled: availableBelts.length === 0,
												value: f.belt,
												onValueChange: (v) => handleChange("belt", v),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													"data-uid": "src/pages/Register.tsx:409:23",
													"data-prohibitions": "[]",
													id: "belt",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
														"data-uid": "src/pages/Register.tsx:410:25",
														"data-prohibitions": "[editContent]",
														placeholder: age === null ? "Informe a Data de Nascimento" : age < 3 ? "Idade mínima: 3 anos" : "Selecione a Faixa..."
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
													"data-uid": "src/pages/Register.tsx:420:23",
													"data-prohibitions": "[editContent]",
													children: availableBelts.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														"data-uid": "src/pages/Register.tsx:422:27",
														"data-prohibitions": "[editContent]",
														value: b,
														children: b
													}, b))
												})]
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Register.tsx:432:15",
								"data-prohibitions": "[]",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									"data-uid": "src/pages/Register.tsx:433:17",
									"data-prohibitions": "[]",
									className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
									children: "Segurança"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
									"data-uid": "src/pages/Register.tsx:436:17",
									"data-prohibitions": "[editContent]",
									label: "Senha",
									id: "password",
									type: "password",
									value: f.password,
									onChange: (e) => handleChange("password", e.target.value),
									required: true
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardFooter, {
						"data-uid": "src/pages/Register.tsx:446:13",
						"data-prohibitions": "[editContent]",
						className: "flex flex-col space-y-4 pt-4 border-t",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							"data-uid": "src/pages/Register.tsx:447:15",
							"data-prohibitions": "[editContent]",
							type: "submit",
							className: "w-full",
							disabled: isLoading,
							children: isLoading ? "Criando conta..." : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
								"data-uid": "src/pages/Register.tsx:452:21",
								"data-prohibitions": "[editContent]",
								className: "mr-2 h-4 w-4"
							}), " Cadastrar"] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/Register.tsx:456:15",
							"data-prohibitions": "[]",
							className: "text-center text-sm text-muted-foreground",
							children: [
								"Já possui uma conta?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									"data-uid": "src/pages/Register.tsx:458:17",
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

//# sourceMappingURL=Register-BgXRIvq2.js.map