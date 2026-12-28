# External evidence

Output of read-only commands on 2026-12-28. Console code: mifunedev/agro-console `development` at `0d9139bc135ef2ef55b30a70a879a5850ce66950`.

```text
$ grep -rnIiE "utm_|mifune_attribution" --include=*.ts --include=*.tsx --include=*.sql --include=*.mjs --include=*.md . | wc -l
0
$ gh issue view 493 -R mifunedev/agro-console --json state,stateReason
{"state":"CLOSED","stateReason":"NOT_PLANNED"}
$ gh pr view 495 -R mifunedev/agro-console --json state,headRefOid
{"headRefOid":"1485f9920973a7dcd3d1197a33197a37354e625c","state":"CLOSED"}
$ gh api <console-funnel-measurement/prd.md at 1485f99> | grep "a-z0-9._-"
- [ ] The helper keeps a value only when the value matches `^[a-z0-9._-]{1,64}$`, and drops each other value.
$ fumadocs-ui 16.19.7 dist/mdx.server.js: createRelativeLink
11:function createRelativeLink(source, page, OverrideLink = defaultMdxComponents.a) {
12-	return function RelativeLink({ href, ...props }) {
13-		return /* @__PURE__ */ jsx(OverrideLink, {
14-			href: href ? source.resolveHref(href, page) : href,
15-			...props
16-		});
17-	};
18-}
19-export { createRelativeLink, defaultMdxComponents as default };
$ fumadocs-ui 16.19.7 dist/components/sidebar/link-item.js: custom item
13:		if (item.type === "custom") return /* @__PURE__ */ jsx("div", {
14-			...props,
15-			children: item.children
16-		});
$ fumadocs-ui 16.19.7 dist/components/sidebar/link-item.js: URL item
26:		return /* @__PURE__ */ jsx(SidebarItem, {
27-			href: item.url,
28-			icon: item.icon,
29-			external: item.external,
30-			active,
31-			...props,
32-			children: item.text
33-		});
$ fumadocs-ui 16.19.7 dist/layouts/docs/slots/sidebar.js: item classes
const itemVariants = cva("relative flex flex-row items-center gap-2 rounded-lg p-2 text-start text-fd-muted-foreground wrap-anywhere [&_svg]:size-4 [&_svg]:shrink-0", { variants: {
	variant: {
		link: "transition-colors hover:bg-fd-accent/50 hover:text-fd-accent-foreground/80 hover:transition-none data-[active=true]:bg-fd-primary/10 data-[active=true]:text-fd-primary data-[active=true]:hover:transition-colors",
		button: "transition-colors hover:bg-fd-accent/50 hover:text-fd-accent-foreground/80 hover:transition-none"
$ longest post campaign, from ls posts/*.md
50 blog-anthropic-reasoning-langchain-init-chat-model
$ npm view @mifunedev/pricing@1.31.0 version
npm error code E401
npm error 401 Unauthorized - GET https://npm.pkg.github.com/@mifunedev%2fpricing
$ command -v agent-browser
(no output, exit 1)
$ fumadocs-core 16.19.7 dist/link.js: external branch of Link
5:function Link({ ref, href = "#", external = !!(href.match(/^\w+:/) || href.startsWith("//")), prefetch, children, ...props }) {
6-	if (external) return /* @__PURE__ */ jsx("a", {
7-		ref,
8-		href,
9-		rel: "noreferrer noopener",
10-		target: "_blank",
11-		...props,
12-		children
13-	});
$ fumadocs-ui 16.19.7 dist/mdx.js: default link component
6:import Link from "fumadocs-core/link";
35:	a: Link,
$ fumadocs-ui 16.19.7 dist/components/sidebar/base.js: SidebarItem icon
193:		children: [icon ?? (props.external ? /* @__PURE__ */ jsx(ExternalLink, {}) : null), children]
$ gh issue view 58 -R mifunedev/website --json state,title
{"state":"OPEN","title":"The pre-paint theme script is pinned by nothing"}
$ gh issue view 58 -R mifunedev/website --json body --jq .body | grep "Add vitest"
1. Add vitest (nothing heavier — no jsdom needed; the existing verification ran fine under plain node with a stub DOM).
$ git grep -n RegisterButton 6372153 -- src
6372153:src/components/buttons/RegisterButton.tsx:4:interface RegisterButtonProps {
6372153:src/components/buttons/RegisterButton.tsx:10:export default function RegisterButton({
6372153:src/components/buttons/RegisterButton.tsx:14:}: RegisterButtonProps) {
$ curl -s https://mifune.dev/ | grep -o 'aria-current="page"' | wc -l
0
$ curl -s https://mifune.dev/ | grep -oE '\\"c\\":\[[^]]*\]'
\"c\":[\"\",\"index\"]
$ curl -s https://mifune.dev/pricing | grep -o 'aria-current="page"' | wc -l
1
$ curl -s https://mifune.dev/pricing | grep -oE '\\"c\\":\[[^]]*\]'
\"c\":[\"\",\"pricing\"]
$ fumadocs-ui 16.19.7 dist/layouts/docs/slots/sidebar.js: desktop sidebar ID
151:			id: "nd-sidebar",
$ fumadocs-ui 16.19.7 dist/components/sidebar/base.js: mobile sidebar ID
166:			id: "nd-sidebar-mobile",
$ for n in 180 181 182 183 184 185 186 187 189 190 192; do echo "$n $(gh pr checks $n -R mifunedev/website | awk -F"\t" '$1 == "Vercel" { print $1, $2, $5 }')"; done
180 Vercel pass Canceled by Ignored Build Step
181 Vercel pass Canceled by Ignored Build Step
182 Vercel pass Canceled by Ignored Build Step
183 Vercel pass Canceled by Ignored Build Step
184 Vercel pass Canceled by Ignored Build Step
185 Vercel pass Canceled by Ignored Build Step
186 Vercel pass Canceled by Ignored Build Step
187 Vercel pass Canceled by Ignored Build Step
189 Vercel pass Canceled by Ignored Build Step
190 Vercel pass Canceled by Ignored Build Step
192 Vercel pass Canceled by Ignored Build Step
$ agro node list 2>/dev/null
NAME              PROVIDER  PROFILE  SIZE  STATUS
glad-rain-1ietk4  console   hand     n4    running
```
