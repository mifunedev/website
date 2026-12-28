# Library excerpts

Each block is a verbatim copy from the installed package. The installed version equals the version in `package-lock.json`.

## L1: next-themes 0.4.6, `setTheme` always writes the key

`dist/index.mjs`. `m` is the storage key, `n` sets the React state.

```js
f=t.useCallback(o=>{let r=typeof o=="function"?o(c):o;n(r);try{localStorage.setItem(m,r)}catch(v){}},[c])
```

## L2: next-themes 0.4.6, the storage listener writes the key again after a removal

`dist/index.mjs`. `f` is `setTheme` of L1, and `l` is `defaultTheme`. A removal has no `newValue`, so the listener calls `f(l)`.

```js
t.useEffect(()=>{let o=r=>{r.key===m&&(r.newValue?n(r.newValue):f(l))};return window.addEventListener("storage",o),()=>window.removeEventListener("storage",o)},[f])
```

## L3: next-themes 0.4.6, the first state

`dist/index.mjs`. The state is the stored value, or `defaultTheme` when no value exists.

```js
H=(e,i)=>{if(O)return;let s;try{s=localStorage.getItem(e)||void 0}catch(u){}return s||i}
```

## L4: @radix-ui/react-menu, a radio item reports each selection

`dist/index.mjs`. The item calls `onValueChange` also when the item is already checked.

```js
        role: "menuitemradio",
        "aria-checked": checked,
        ...radioItemProps,
        ref: forwardedRef,
        "data-state": getCheckedState(checked),
        onSelect: composeEventHandlers(
          radioItemProps.onSelect,
          () => context.onValueChange?.(value),
          { checkForDefaultPrevented: false }
        )
      }
```

## L5: fumadocs-ui 16.19.7, the docs theme switch

`dist/layouts/shared/slots/theme-switch.js`. The default mode is `light-dark`. A click stores the other theme.

```js
	if (mode === "light-dark") {
		const value = mounted ? resolvedTheme : null;
		return /* @__PURE__ */ jsx("button", {
			className: container,
			"aria-label": t("Toggle Theme", { note: "aria-label" }),
			onClick: () => handleThemeChange(value === "light" ? "dark" : "light"),
			"data-theme-toggle": "",
			children: full.map(([key, Icon]) => {
				if (key === "system") return;
```

## L6: fumadocs-ui 16.19.7, a layout can replace the switch

`dist/layouts/shared/client.js`. The switch is on by default (`themeSwitchEnabled = true`).

```js
	function InlineThemeSwitch(props) {
		const { themeSwitch } = useProps();
		if (themeSwitch.component) return themeSwitch.component;
		return /* @__PURE__ */ jsx(ThemeSwitch, {
			...props,
			...themeSwitch
		});
	}
...
				themeSwitch: themeSwitchEnabled && (slots.themeSwitch ?? InlineThemeSwitch),
```
