import { p as __toESM, u as require_react } from "./button-CtkNwNeZ.js";
//#region ../../cache/modules/sistema-de-gestao-atkdgv-9986a/node_modules/.pnpm/@radix-ui+react-use-callback-ref@1.1.1_@types+react@19.2.14_react@19.2.4/node_modules/@radix-ui/react-use-callback-ref/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function useCallbackRef(callback) {
	const callbackRef = import_react.useRef(callback);
	import_react.useEffect(() => {
		callbackRef.current = callback;
	});
	return import_react.useMemo(() => (...args) => callbackRef.current?.(...args), []);
}
//#endregion
export { useCallbackRef as t };

//# sourceMappingURL=dist-B41B7G20.js.map