# Library excerpts

Each block in L1 to L7 and in L9 is a verbatim copy from the installed package. The installed version equals the version in `package-lock.json`. The blocks in L8 and L10 are verbatim copies from web standards.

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

`dist/layouts/shared/slots/theme-switch.js`. The default mode is `light-dark`. A click stores the other theme. The switch uses `useTheme` of next-themes, so it changes the theme of the site.

```js
import { useTheme } from "next-themes";
...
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

## L7: @radix-ui/react-menu 2.2.1, `textValue` replaces the text content in the typeahead

`dist/index.mjs`, lines 237-240 and 471. The typeahead compares the `textValue` of each item. The item uses its text content only when the `textValue` property is absent.

```js
      const currentMatch = items.find((item) => item.ref.current === currentItem)?.textValue;
      const values = items.map((item) => item.textValue);
      const nextMatch = getNextMatch(values, search, currentMatch);
      const newItem = items.find((item) => item.textValue === nextMatch)?.ref.current;
...
        textValue: textValue ?? textContent,
```

## L8: DOM standard, a web standard and not an installed package, the order of capture listeners

`dom.bs` in the repository `whatwg/dom` at commit `b86566b9cb3a6bd21feaf0ebc9e8c61a78f68111`, lines 1505-1518 and 1697-1701. The first part is from the dispatch steps. The browser does the capturing pass over the whole path first, and the path includes the target. The second part is from the inner invoke steps. The capturing pass skips each listener without capture, so that listener runs in a later pass.

```html
   <li>
    <p><a for=list>For each</a> <var>item</var> of <var>event</var>'s <a for=Event>path</a>, in
    reverse order:

    <ol>
     <li><p>If <var>item</var>'s <a for="event path item">shadow-adjusted target</a> is non-null, then
     set <var>event</var>'s {{Event/eventPhase}} attribute to {{Event/AT_TARGET}}.

     <li><p>Otherwise, set <var>event</var>'s {{Event/eventPhase}} attribute to
     {{Event/CAPTURING_PHASE}}.

     <li><p><a>Invoke</a> with <var>item</var>, <var>event</var>, "<code>capturing</code>", and
     <var>legacyOutputDidListenersThrowFlag</var> if given.
    </ol>
...
   <li><p>If <var>phase</var> is "<code>capturing</code>" and <var>listener</var>'s
   <a for="event listener">capture</a> is false, then <a for=iteration>continue</a>.

   <li><p>If <var>phase</var> is "<code>bubbling</code>" and <var>listener</var>'s
   <a for="event listener">capture</a> is true, then <a for=iteration>continue</a>.
```

## L9: next-themes 0.4.6, only System follows the device

`dist/index.mjs`. `c` is the theme state, `s` is `enableSystem`, `e` is `forcedTheme`, and `S` applies a theme to the page. On a change of the device preference, the listener calls `S` only when the theme state is `system`.

```js
A=t.useCallback(o=>{let r=E(o);y(r),c==="system"&&s&&!e&&S("system")},[c,e]);t.useEffect(()=>{let o=window.matchMedia(I);return o.addListener(A),A(o),()=>o.removeListener(A)},[A])
```

## L10: HTML standard, a web standard and not an installed package, `setItem` with an equal value

`source` in the repository `whatwg/html` at commit `dfb63a41172a0a91253f9165cf6db69cd6a396ca`, lines 141724-141744 and 141755-141756. If the new value equals the stored value, the steps return before the broadcast. The broadcast sends the `storage` event to the other tabs.

```html
  <p>The <dfn method for="Storage"><code data-x="dom-Storage-setItem">setItem(<var>key</var>,
  <var>value</var>)</code></dfn> method steps are:</p>

  <ol>
   <li><p>Let <var>oldValue</var> be null.</p></li>

   <li><p>Let <var>reorder</var> be true.</p></li>

   <li>
    <p>If <span>this</span>'s <span data-x="concept-Storage-map">map</span>[<var>key</var>]
    <span data-x="map exists">exists</span>:</p>

    <ol>
     <li><p>Set <var>oldValue</var> to <span>this</span>'s <span
     data-x="concept-Storage-map">map</span>[<var>key</var>].</p></li>

     <li><p>If <var>oldValue</var> <span>is</span> <var>value</var>, then return.</p></li>

     <li><p>Set <var>reorder</var> to false.</p></li>
    </ol>
   </li>
...
   <li><p><span data-x="concept-Storage-broadcast">Broadcast</span> <span>this</span> with
   <var>key</var>, <var>oldValue</var>, and <var>value</var>.</p></li>
```
