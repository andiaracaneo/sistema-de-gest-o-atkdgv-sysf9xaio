import { l as require_jsx_runtime, p as __toESM, u as require_react } from "./button-CtkNwNeZ.js";
import { t as Primitive } from "./dist-CCoQfd0B.js";
//#region ../../cache/modules/sistema-de-gestao-atkdgv-9986a/node_modules/.pnpm/@radix-ui+react-aspect-ratio@1.1.8_@types+react-dom@19.2.3_@types+react@19.2.14__@types_93c53edbfaac53d9d2b10dc74f6122b5/node_modules/@radix-ui/react-aspect-ratio/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var NAME = "AspectRatio";
var AspectRatio$1 = import_react.forwardRef((props, forwardedRef) => {
	const { ratio = 1 / 1, style, ...aspectRatioProps } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: {
			position: "relative",
			width: "100%",
			paddingBottom: `${100 / ratio}%`
		},
		"data-radix-aspect-ratio-wrapper": "",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
			...aspectRatioProps,
			ref: forwardedRef,
			style: {
				...style,
				position: "absolute",
				top: 0,
				right: 0,
				bottom: 0,
				left: 0
			}
		})
	});
});
AspectRatio$1.displayName = NAME;
//#endregion
//#region src/components/ui/aspect-ratio.tsx
var AspectRatio = AspectRatio$1;
//#endregion
export { AspectRatio as t };

//# sourceMappingURL=aspect-ratio-BMHpAWzp.js.map