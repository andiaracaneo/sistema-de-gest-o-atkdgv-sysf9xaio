import { d as require_jsx_runtime, f as require_react, h as __toESM, i as validateCPF, r as formatCPF, t as Button } from "./button-aGNdR3KN.js";
import "./react-dom-CJryXle7.js";
import { t as createLucideIcon } from "./createLucideIcon-DMnYI1W8.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DZfD9PMh.js";
import { t as UserPlus } from "./user-plus-2JAQmbvb.js";
import "./es2015-BrJABBFb.js";
import { n as Label } from "./dist-CWG4qvS1.js";
import { L as useNavigate, M as useAppStore, N as toast, P as Link, c as CardDescription, d as CardTitle, f as logo_atkdgv_2022_ed746_default, l as CardFooter, o as Card, s as CardContent, u as CardHeader, w as Input } from "./index-DW0H7j3_.js";
var LoaderCircle = createLucideIcon("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]);
//#endregion
//#region src/lib/constants.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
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
//#endregion
//#region src/components/ui/input-field.tsx
var import_jsx_runtime = require_jsx_runtime();
function InputField({ label, id, required, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/components/ui/input-field.tsx:12:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
			"data-uid": "src/components/ui/input-field.tsx:13:7",
			"data-prohibitions": "[editContent]",
			htmlFor: id,
			children: [
				label,
				" ",
				required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-uid": "src/components/ui/input-field.tsx:14:30",
					"data-prohibitions": "[]",
					className: "text-destructive",
					children: "*"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			"data-uid": "src/components/ui/input-field.tsx:16:7",
			"data-prohibitions": "[editContent]",
			id,
			required,
			...props
		})]
	});
}
//#endregion
//#region src/components/auth/RegisterForm.tsx
function RegisterForm() {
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
	const handleRegister = async (e) => {
		e.preventDefault();
		if (!f.profile) return toast({
			title: "Atenção",
			description: "Por favor, selecione o Perfil de Usuário.",
			variant: "destructive"
		});
		if (!f.name || !f.birthDate || !f.email || !f.cpf || !f.rg || !f.password) return toast({
			title: "Atenção",
			description: "Por favor, preencha todos os campos obrigatórios (Dados Pessoais e Senha).",
			variant: "destructive"
		});
		if (f.profile === "student" && (!f.team || !f.belt || !f.mentor)) return toast({
			title: "Atenção",
			description: "Alunos devem selecionar Academia, Faixa e Professor Responsável.",
			variant: "destructive"
		});
		if (!validateCPF(f.cpf)) return toast({
			title: "Atenção",
			description: "Por favor, insira um CPF válido.",
			variant: "destructive"
		});
		if (f.profile === "teacher") {
			if (users.some((u) => (u.role === "teacher" || u.role === "master") && u.name === f.name && u.status !== "rejected")) return toast({
				title: "Erro",
				description: "Este professor já possui um cadastro ativo no sistema.",
				variant: "destructive"
			});
		}
		setIsLoading(true);
		try {
			await new Promise((resolve) => setTimeout(resolve, 1e3));
			const payload = {
				...f,
				role: f.profile
			};
			if (f.belt) payload.belt = f.belt;
			if (registerUser(payload)) {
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
		} catch (error) {
			toast({
				title: "Erro",
				description: "Ocorreu um erro ao processar o cadastro.",
				variant: "destructive"
			});
		} finally {
			setIsLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		"data-uid": "src/components/auth/RegisterForm.tsx:148:5",
		"data-prohibitions": "[editContent]",
		onSubmit: handleRegister,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			"data-uid": "src/components/auth/RegisterForm.tsx:149:7",
			"data-prohibitions": "[editContent]",
			className: "space-y-6 max-h-[60vh] overflow-y-auto pr-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/components/auth/RegisterForm.tsx:150:9",
					"data-prohibitions": "[]",
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						"data-uid": "src/components/auth/RegisterForm.tsx:151:11",
						"data-prohibitions": "[]",
						className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
						children: "Tipo de Conta"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/components/auth/RegisterForm.tsx:154:11",
						"data-prohibitions": "[]",
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/components/auth/RegisterForm.tsx:155:13",
							"data-prohibitions": "[]",
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								"data-uid": "src/components/auth/RegisterForm.tsx:156:15",
								"data-prohibitions": "[]",
								htmlFor: "profile",
								children: ["Perfil de Usuário ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-uid": "src/components/auth/RegisterForm.tsx:157:35",
									"data-prohibitions": "[]",
									className: "text-destructive",
									children: "*"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								"data-uid": "src/components/auth/RegisterForm.tsx:159:15",
								"data-prohibitions": "[]",
								value: f.profile || void 0,
								onValueChange: (v) => handleChange("profile", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									"data-uid": "src/components/auth/RegisterForm.tsx:163:17",
									"data-prohibitions": "[]",
									id: "profile",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
										"data-uid": "src/components/auth/RegisterForm.tsx:164:19",
										"data-prohibitions": "[editContent]",
										placeholder: "Selecione..."
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
									"data-uid": "src/components/auth/RegisterForm.tsx:166:17",
									"data-prohibitions": "[]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										"data-uid": "src/components/auth/RegisterForm.tsx:167:19",
										"data-prohibitions": "[]",
										value: "student",
										children: "Aluno"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										"data-uid": "src/components/auth/RegisterForm.tsx:168:19",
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
					"data-uid": "src/components/auth/RegisterForm.tsx:175:9",
					"data-prohibitions": "[editContent]",
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						"data-uid": "src/components/auth/RegisterForm.tsx:176:11",
						"data-prohibitions": "[]",
						className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
						children: "Dados Pessoais"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/auth/RegisterForm.tsx:179:11",
						"data-prohibitions": "[editContent]",
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: [
							f.profile === "teacher" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/components/auth/RegisterForm.tsx:181:15",
								"data-prohibitions": "[editContent]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									"data-uid": "src/components/auth/RegisterForm.tsx:182:17",
									"data-prohibitions": "[]",
									htmlFor: "name",
									children: ["Nome completo do professor ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-uid": "src/components/auth/RegisterForm.tsx:183:46",
										"data-prohibitions": "[]",
										className: "text-destructive",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									"data-uid": "src/components/auth/RegisterForm.tsx:185:17",
									"data-prohibitions": "[editContent]",
									value: f.name || void 0,
									onValueChange: (v) => handleChange("name", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										"data-uid": "src/components/auth/RegisterForm.tsx:186:19",
										"data-prohibitions": "[]",
										id: "name",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
											"data-uid": "src/components/auth/RegisterForm.tsx:187:21",
											"data-prohibitions": "[editContent]",
											placeholder: "Selecione seu nome..."
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
										"data-uid": "src/components/auth/RegisterForm.tsx:189:19",
										"data-prohibitions": "[editContent]",
										children: instructors.map((inst) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											"data-uid": "src/components/auth/RegisterForm.tsx:191:23",
											"data-prohibitions": "[editContent]",
											value: inst,
											children: inst
										}, inst))
									})]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
								"data-uid": "src/components/auth/RegisterForm.tsx:199:15",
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
								"data-uid": "src/components/auth/RegisterForm.tsx:209:13",
								"data-prohibitions": "[editContent]",
								label: "E-mail",
								id: "email",
								type: "email",
								value: f.email,
								onChange: (e) => handleChange("email", e.target.value),
								required: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
								"data-uid": "src/components/auth/RegisterForm.tsx:217:13",
								"data-prohibitions": "[editContent]",
								label: "Data de Nascimento",
								id: "birthDate",
								type: "date",
								value: f.birthDate,
								onChange: (e) => handleChange("birthDate", e.target.value),
								required: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
								"data-uid": "src/components/auth/RegisterForm.tsx:225:13",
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
								"data-uid": "src/components/auth/RegisterForm.tsx:234:13",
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
					"data-uid": "src/components/auth/RegisterForm.tsx:245:9",
					"data-prohibitions": "[]",
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						"data-uid": "src/components/auth/RegisterForm.tsx:246:11",
						"data-prohibitions": "[]",
						className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
						children: "Endereço"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/auth/RegisterForm.tsx:249:11",
						"data-prohibitions": "[]",
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"data-uid": "src/components/auth/RegisterForm.tsx:250:13",
								"data-prohibitions": "[]",
								className: "md:col-span-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
									"data-uid": "src/components/auth/RegisterForm.tsx:251:15",
									"data-prohibitions": "[editContent]",
									label: "Rua",
									id: "address",
									value: f.address,
									onChange: (e) => handleChange("address", e.target.value),
									required: true
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
								"data-uid": "src/components/auth/RegisterForm.tsx:259:13",
								"data-prohibitions": "[editContent]",
								label: "Número",
								id: "addressNumber",
								value: f.addressNumber,
								onChange: (e) => handleChange("addressNumber", e.target.value),
								required: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
								"data-uid": "src/components/auth/RegisterForm.tsx:266:13",
								"data-prohibitions": "[editContent]",
								label: "Bairro",
								id: "neighborhood",
								value: f.neighborhood,
								onChange: (e) => handleChange("neighborhood", e.target.value),
								required: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
								"data-uid": "src/components/auth/RegisterForm.tsx:273:13",
								"data-prohibitions": "[editContent]",
								label: "Cidade",
								id: "city",
								value: f.city,
								onChange: (e) => handleChange("city", e.target.value),
								required: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
								"data-uid": "src/components/auth/RegisterForm.tsx:280:13",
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
					"data-uid": "src/components/auth/RegisterForm.tsx:291:9",
					"data-prohibitions": "[editContent]",
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						"data-uid": "src/components/auth/RegisterForm.tsx:292:11",
						"data-prohibitions": "[]",
						className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
						children: "Informações da Academia"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/auth/RegisterForm.tsx:295:11",
						"data-prohibitions": "[editContent]",
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: [
							f.profile === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/components/auth/RegisterForm.tsx:297:15",
								"data-prohibitions": "[editContent]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									"data-uid": "src/components/auth/RegisterForm.tsx:298:17",
									"data-prohibitions": "[]",
									htmlFor: "mentor",
									children: ["Professor Responsável ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-uid": "src/components/auth/RegisterForm.tsx:299:41",
										"data-prohibitions": "[]",
										className: "text-destructive",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									"data-uid": "src/components/auth/RegisterForm.tsx:301:17",
									"data-prohibitions": "[editContent]",
									value: f.mentor || void 0,
									onValueChange: (v) => handleChange("mentor", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										"data-uid": "src/components/auth/RegisterForm.tsx:305:19",
										"data-prohibitions": "[]",
										id: "mentor",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
											"data-uid": "src/components/auth/RegisterForm.tsx:306:21",
											"data-prohibitions": "[editContent]",
											placeholder: "Selecione..."
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
										"data-uid": "src/components/auth/RegisterForm.tsx:308:19",
										"data-prohibitions": "[editContent]",
										children: instructors.map((inst) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											"data-uid": "src/components/auth/RegisterForm.tsx:310:23",
											"data-prohibitions": "[editContent]",
											value: inst,
											children: inst
										}, inst))
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/components/auth/RegisterForm.tsx:318:13",
								"data-prohibitions": "[editContent]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									"data-uid": "src/components/auth/RegisterForm.tsx:319:15",
									"data-prohibitions": "[editContent]",
									htmlFor: "team",
									children: [
										"Academia / Unidade",
										" ",
										f.profile === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"data-uid": "src/components/auth/RegisterForm.tsx:321:45",
											"data-prohibitions": "[]",
											className: "text-destructive",
											children: "*"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									"data-uid": "src/components/auth/RegisterForm.tsx:323:15",
									"data-prohibitions": "[editContent]",
									value: f.team || void 0,
									onValueChange: (v) => handleChange("team", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										"data-uid": "src/components/auth/RegisterForm.tsx:324:17",
										"data-prohibitions": "[]",
										id: "team",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
											"data-uid": "src/components/auth/RegisterForm.tsx:325:19",
											"data-prohibitions": "[editContent]",
											placeholder: "Selecione..."
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
										"data-uid": "src/components/auth/RegisterForm.tsx:327:17",
										"data-prohibitions": "[editContent]",
										children: academies.map((ac) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											"data-uid": "src/components/auth/RegisterForm.tsx:329:21",
											"data-prohibitions": "[editContent]",
											value: ac,
											children: ac
										}, ac))
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/components/auth/RegisterForm.tsx:336:13",
								"data-prohibitions": "[editContent]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									"data-uid": "src/components/auth/RegisterForm.tsx:337:15",
									"data-prohibitions": "[editContent]",
									htmlFor: "belt",
									children: [
										"Graduação / Faixa Atual",
										" ",
										f.profile === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"data-uid": "src/components/auth/RegisterForm.tsx:339:45",
											"data-prohibitions": "[]",
											className: "text-destructive",
											children: "*"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									"data-uid": "src/components/auth/RegisterForm.tsx:341:15",
									"data-prohibitions": "[editContent]",
									disabled: availableBelts.length === 0,
									value: f.belt || void 0,
									onValueChange: (v) => handleChange("belt", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										"data-uid": "src/components/auth/RegisterForm.tsx:346:17",
										"data-prohibitions": "[]",
										id: "belt",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
											"data-uid": "src/components/auth/RegisterForm.tsx:347:19",
											"data-prohibitions": "[editContent]",
											placeholder: age === null ? "Informe a Data de Nascimento" : age < 3 ? "Idade mínima: 3 anos" : "Selecione a Faixa..."
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
										"data-uid": "src/components/auth/RegisterForm.tsx:357:17",
										"data-prohibitions": "[editContent]",
										children: availableBelts.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											"data-uid": "src/components/auth/RegisterForm.tsx:359:21",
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
					"data-uid": "src/components/auth/RegisterForm.tsx:369:9",
					"data-prohibitions": "[]",
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						"data-uid": "src/components/auth/RegisterForm.tsx:370:11",
						"data-prohibitions": "[]",
						className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
						children: "Segurança"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
						"data-uid": "src/components/auth/RegisterForm.tsx:373:11",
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
			"data-uid": "src/components/auth/RegisterForm.tsx:383:7",
			"data-prohibitions": "[editContent]",
			className: "flex flex-col space-y-4 pt-4 border-t",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				"data-uid": "src/components/auth/RegisterForm.tsx:384:9",
				"data-prohibitions": "[editContent]",
				type: "submit",
				className: "w-full",
				disabled: isLoading,
				children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
					"data-uid": "src/components/auth/RegisterForm.tsx:387:15",
					"data-prohibitions": "[editContent]",
					className: "mr-2 h-4 w-4 animate-spin"
				}), " Processando..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
					"data-uid": "src/components/auth/RegisterForm.tsx:391:15",
					"data-prohibitions": "[editContent]",
					className: "mr-2 h-4 w-4"
				}), " Cadastrar"] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/auth/RegisterForm.tsx:395:9",
				"data-prohibitions": "[]",
				className: "text-center text-sm text-muted-foreground",
				children: [
					"Já possui uma conta?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						"data-uid": "src/components/auth/RegisterForm.tsx:397:11",
						"data-prohibitions": "[]",
						to: "/",
						className: "font-medium text-primary hover:underline",
						children: "Faça login"
					})
				]
			})]
		})]
	});
}
//#endregion
//#region src/pages/Register.tsx
function Register() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/pages/Register.tsx:8:5",
		"data-prohibitions": "[]",
		className: "min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4 py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/Register.tsx:9:7",
			"data-prohibitions": "[]",
			className: "w-full max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				"data-uid": "src/pages/Register.tsx:10:9",
				"data-prohibitions": "[]",
				to: "/",
				className: "flex flex-col items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					"data-uid": "src/pages/Register.tsx:11:11",
					"data-prohibitions": "[editContent]",
					src: logo_atkdgv_2022_ed746_default,
					alt: "ATK DGV Logo",
					className: "h-24 w-auto object-contain drop-shadow-md transition-transform hover:scale-105 duration-300"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/pages/Register.tsx:18:9",
				"data-prohibitions": "[]",
				className: "border-2 shadow-lg bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/75",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/pages/Register.tsx:19:11",
					"data-prohibitions": "[]",
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/pages/Register.tsx:20:13",
						"data-prohibitions": "[]",
						className: "text-2xl text-center",
						children: "Criar Nova Conta"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/pages/Register.tsx:21:13",
						"data-prohibitions": "[]",
						className: "text-center",
						children: "Preencha os dados abaixo para se cadastrar na ATK DGV"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterForm, {
					"data-uid": "src/pages/Register.tsx:25:11",
					"data-prohibitions": "[editContent]"
				})]
			})]
		})
	});
}
//#endregion
export { Register as default };

//# sourceMappingURL=Register-4swbWWHF.js.map