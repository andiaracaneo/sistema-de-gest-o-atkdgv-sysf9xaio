import { d as require_jsx_runtime, f as require_react, h as __toESM, i as validateCPF, r as formatCPF, t as Button } from "./button-aGNdR3KN.js";
import "./react-dom-CJryXle7.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DZfD9PMh.js";
import { t as UserPlus } from "./user-plus-2JAQmbvb.js";
import "./es2015-BrJABBFb.js";
import { n as Label } from "./dist-CWG4qvS1.js";
import { L as useNavigate, M as useAppStore, N as toast, P as Link, c as CardDescription, d as CardTitle, f as logo_atkdgv_2022_ed746_default, l as CardFooter, o as Card, s as CardContent, u as CardHeader, w as Input } from "./index-lP1MrApA.js";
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
function InputField({ label, id, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Register.tsx:58:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			"data-uid": "src/pages/Register.tsx:59:7",
			"data-prohibitions": "[editContent]",
			htmlFor: id,
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			"data-uid": "src/pages/Register.tsx:60:7",
			"data-prohibitions": "[editContent]",
			id,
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
		"data-uid": "src/pages/Register.tsx:196:5",
		"data-prohibitions": "[editContent]",
		className: "min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4 py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/Register.tsx:197:7",
			"data-prohibitions": "[editContent]",
			className: "w-full max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				"data-uid": "src/pages/Register.tsx:198:9",
				"data-prohibitions": "[]",
				to: "/",
				className: "flex flex-col items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					"data-uid": "src/pages/Register.tsx:199:11",
					"data-prohibitions": "[editContent]",
					src: logo_atkdgv_2022_ed746_default,
					alt: "ATK DGV Logo",
					className: "h-24 w-auto object-contain drop-shadow-md transition-transform hover:scale-105 duration-300"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/pages/Register.tsx:206:9",
				"data-prohibitions": "[editContent]",
				className: "border-2 shadow-lg bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/75",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/pages/Register.tsx:207:11",
					"data-prohibitions": "[]",
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/pages/Register.tsx:208:13",
						"data-prohibitions": "[]",
						className: "text-2xl text-center",
						children: "Criar Nova Conta"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/pages/Register.tsx:209:13",
						"data-prohibitions": "[]",
						className: "text-center",
						children: "Preencha os dados abaixo para se cadastrar na ATK DGV"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					"data-uid": "src/pages/Register.tsx:213:11",
					"data-prohibitions": "[editContent]",
					onSubmit: handleRegister,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						"data-uid": "src/pages/Register.tsx:214:13",
						"data-prohibitions": "[editContent]",
						className: "space-y-6 max-h-[60vh] overflow-y-auto pr-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Register.tsx:215:15",
								"data-prohibitions": "[]",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									"data-uid": "src/pages/Register.tsx:216:17",
									"data-prohibitions": "[]",
									className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
									children: "Tipo de Conta"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-uid": "src/pages/Register.tsx:219:17",
									"data-prohibitions": "[]",
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/Register.tsx:220:19",
										"data-prohibitions": "[]",
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											"data-uid": "src/pages/Register.tsx:221:21",
											"data-prohibitions": "[]",
											htmlFor: "profile",
											children: "Perfil de Usuário"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											"data-uid": "src/pages/Register.tsx:222:21",
											"data-prohibitions": "[]",
											value: f.profile,
											onValueChange: (v) => handleChange("profile", v),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
												"data-uid": "src/pages/Register.tsx:223:23",
												"data-prohibitions": "[]",
												id: "profile",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
													"data-uid": "src/pages/Register.tsx:224:25",
													"data-prohibitions": "[editContent]",
													placeholder: "Selecione..."
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
												"data-uid": "src/pages/Register.tsx:226:23",
												"data-prohibitions": "[]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													"data-uid": "src/pages/Register.tsx:227:25",
													"data-prohibitions": "[]",
													value: "student",
													children: "Aluno"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													"data-uid": "src/pages/Register.tsx:228:25",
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
								"data-uid": "src/pages/Register.tsx:235:15",
								"data-prohibitions": "[editContent]",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									"data-uid": "src/pages/Register.tsx:236:17",
									"data-prohibitions": "[]",
									className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
									children: "Dados Pessoais"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Register.tsx:239:17",
									"data-prohibitions": "[editContent]",
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [
										f.profile === "teacher" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Register.tsx:241:21",
											"data-prohibitions": "[editContent]",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Register.tsx:242:23",
												"data-prohibitions": "[]",
												htmlFor: "name",
												children: "Nome completo do professor"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												"data-uid": "src/pages/Register.tsx:243:23",
												"data-prohibitions": "[editContent]",
												value: f.name,
												onValueChange: (v) => handleChange("name", v),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													"data-uid": "src/pages/Register.tsx:244:25",
													"data-prohibitions": "[]",
													id: "name",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
														"data-uid": "src/pages/Register.tsx:245:27",
														"data-prohibitions": "[editContent]",
														placeholder: "Selecione seu nome..."
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
													"data-uid": "src/pages/Register.tsx:247:25",
													"data-prohibitions": "[editContent]",
													children: instructors.map((inst) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														"data-uid": "src/pages/Register.tsx:249:29",
														"data-prohibitions": "[editContent]",
														value: inst,
														children: inst
													}, inst))
												})]
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:257:21",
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
											"data-uid": "src/pages/Register.tsx:267:19",
											"data-prohibitions": "[editContent]",
											label: "E-mail",
											id: "email",
											type: "email",
											value: f.email,
											onChange: (e) => handleChange("email", e.target.value),
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:275:19",
											"data-prohibitions": "[editContent]",
											label: "Data de Nascimento",
											id: "birthDate",
											type: "date",
											value: f.birthDate,
											onChange: (e) => handleChange("birthDate", e.target.value),
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:283:19",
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
											"data-uid": "src/pages/Register.tsx:292:19",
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
								"data-uid": "src/pages/Register.tsx:303:15",
								"data-prohibitions": "[]",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									"data-uid": "src/pages/Register.tsx:304:17",
									"data-prohibitions": "[]",
									className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
									children: "Endereço"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Register.tsx:307:17",
									"data-prohibitions": "[]",
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											"data-uid": "src/pages/Register.tsx:308:19",
											"data-prohibitions": "[]",
											className: "md:col-span-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
												"data-uid": "src/pages/Register.tsx:309:21",
												"data-prohibitions": "[editContent]",
												label: "Rua",
												id: "address",
												value: f.address,
												onChange: (e) => handleChange("address", e.target.value),
												required: true
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:317:19",
											"data-prohibitions": "[editContent]",
											label: "Número",
											id: "addressNumber",
											value: f.addressNumber,
											onChange: (e) => handleChange("addressNumber", e.target.value),
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:324:19",
											"data-prohibitions": "[editContent]",
											label: "Bairro",
											id: "neighborhood",
											value: f.neighborhood,
											onChange: (e) => handleChange("neighborhood", e.target.value),
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:331:19",
											"data-prohibitions": "[editContent]",
											label: "Cidade",
											id: "city",
											value: f.city,
											onChange: (e) => handleChange("city", e.target.value),
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
											"data-uid": "src/pages/Register.tsx:338:19",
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
								"data-uid": "src/pages/Register.tsx:349:15",
								"data-prohibitions": "[editContent]",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									"data-uid": "src/pages/Register.tsx:350:17",
									"data-prohibitions": "[]",
									className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
									children: "Informações da Academia"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Register.tsx:353:17",
									"data-prohibitions": "[editContent]",
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [
										f.profile === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Register.tsx:355:21",
											"data-prohibitions": "[editContent]",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Register.tsx:356:23",
												"data-prohibitions": "[]",
												htmlFor: "mentor",
												children: "Professor Responsável"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												"data-uid": "src/pages/Register.tsx:357:23",
												"data-prohibitions": "[editContent]",
												value: f.mentor,
												onValueChange: (v) => handleChange("mentor", v),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													"data-uid": "src/pages/Register.tsx:358:25",
													"data-prohibitions": "[]",
													id: "mentor",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
														"data-uid": "src/pages/Register.tsx:359:27",
														"data-prohibitions": "[editContent]",
														placeholder: "Selecione..."
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
													"data-uid": "src/pages/Register.tsx:361:25",
													"data-prohibitions": "[editContent]",
													children: instructors.map((inst) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														"data-uid": "src/pages/Register.tsx:363:29",
														"data-prohibitions": "[editContent]",
														value: inst,
														children: inst
													}, inst))
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Register.tsx:372:19",
											"data-prohibitions": "[editContent]",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
												"data-uid": "src/pages/Register.tsx:373:21",
												"data-prohibitions": "[editContent]",
												htmlFor: "team",
												children: ["Academia / Unidade ", f.profile === "student" && "*"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												"data-uid": "src/pages/Register.tsx:376:21",
												"data-prohibitions": "[editContent]",
												value: f.team,
												onValueChange: (v) => handleChange("team", v),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													"data-uid": "src/pages/Register.tsx:377:23",
													"data-prohibitions": "[]",
													id: "team",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
														"data-uid": "src/pages/Register.tsx:378:25",
														"data-prohibitions": "[editContent]",
														placeholder: "Selecione..."
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
													"data-uid": "src/pages/Register.tsx:380:23",
													"data-prohibitions": "[editContent]",
													children: academies.map((ac) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														"data-uid": "src/pages/Register.tsx:382:27",
														"data-prohibitions": "[editContent]",
														value: ac,
														children: ac
													}, ac))
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Register.tsx:390:19",
											"data-prohibitions": "[editContent]",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
												"data-uid": "src/pages/Register.tsx:391:21",
												"data-prohibitions": "[editContent]",
												htmlFor: "belt",
												children: ["Graduação / Faixa Atual ", f.profile === "student" && "*"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												"data-uid": "src/pages/Register.tsx:394:21",
												"data-prohibitions": "[editContent]",
												disabled: availableBelts.length === 0,
												value: f.belt,
												onValueChange: (v) => handleChange("belt", v),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													"data-uid": "src/pages/Register.tsx:399:23",
													"data-prohibitions": "[]",
													id: "belt",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
														"data-uid": "src/pages/Register.tsx:400:25",
														"data-prohibitions": "[editContent]",
														placeholder: age === null ? "Informe a Data de Nascimento" : age < 3 ? "Idade mínima: 3 anos" : "Selecione a Faixa..."
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
													"data-uid": "src/pages/Register.tsx:410:23",
													"data-prohibitions": "[editContent]",
													children: availableBelts.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														"data-uid": "src/pages/Register.tsx:412:27",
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
								"data-uid": "src/pages/Register.tsx:422:15",
								"data-prohibitions": "[]",
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									"data-uid": "src/pages/Register.tsx:423:17",
									"data-prohibitions": "[]",
									className: "text-sm font-semibold uppercase text-muted-foreground tracking-wider",
									children: "Segurança"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
									"data-uid": "src/pages/Register.tsx:426:17",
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
						"data-uid": "src/pages/Register.tsx:436:13",
						"data-prohibitions": "[editContent]",
						className: "flex flex-col space-y-4 pt-4 border-t",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							"data-uid": "src/pages/Register.tsx:437:15",
							"data-prohibitions": "[editContent]",
							type: "submit",
							className: "w-full",
							disabled: isLoading,
							children: isLoading ? "Criando conta..." : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
								"data-uid": "src/pages/Register.tsx:442:21",
								"data-prohibitions": "[editContent]",
								className: "mr-2 h-4 w-4"
							}), " Cadastrar"] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/Register.tsx:446:15",
							"data-prohibitions": "[]",
							className: "text-center text-sm text-muted-foreground",
							children: [
								"Já possui uma conta?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									"data-uid": "src/pages/Register.tsx:448:17",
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

//# sourceMappingURL=Register-3o21An6N.js.map