# Browser runs

Status: each row passes. Row B8 uses this criterion: the late theme change is not worse than on the original site. The supervisor changed it on 2026-12-28, under the general approval of the operator. `flash-comparison.md` gives that proof.

Tested commit for each run: `7c17295590ae84717c7c59955c024debb478575b`, on the Hand. At this commit, `npm test` exits 0 (4660 of 4660), `npm run lint` exits 0, and `npm run build` exits 0. `npm run start` served the build.

## Runs

| Run | Result | Use as proof |
|---|---|---|
| 1 | The supervisor stopped the run on purpose. The script opened one browser session for each hour and page, and closed none. At 8 sessions, the Hand had 370 MiB of free memory | None |
| 2 | 29 of 31 rows pass. B1 on `/` at 1280x720 and B8 on `/docs` at 1280x720 fail | None |
| 3 | 29 of 31 rows pass. B8 on `/` at 1280x720 and B8 on `/docs` at 414x896 fail | Each row except B8 |
| 4 | B8 only: 3 of 3 rows pass on state, copy, and hydration errors. The run records 3 late loads of 36, and `flash-comparison.md` judges late changes | B8 |

In run 1, most rows also gave a false FAIL, because the script compared object keys in a fixed order.

After runs 2 and 3, no session, browser process, or server of this task remained.

## Failed rows

| Run | Row | Output |
|---|---|---|
| 2 | B1 `/` 1280x720, reload step (B4) | Each value was correct, except `copyVisible: false` |
| 2 | B8 `/docs` 1280x720, System | Class change at 225 ms, first paint at 224 ms |
| 3 | B8 `/` 1280x720, Light, load 2 | Class change at 520.8 ms, first frame at 486.6 ms, first paint at 512 ms |
| 3 | B8 `/docs` 414x896, Automatic, load 1 | Class change at 318.1 ms, first frame at 171.0 ms, first paint at 204 ms |

## Changes to the method after run 2

- **B1:** run 2 read the menu 200 ms after it opened. Run 3 reads the menu when its position is equal in two reads and no animation runs. B1 passes in run 3 at each page and size.
- **B8:** each first-paint time in run 2 is a multiple of 4 ms. Run 3 accepts a class change less than 4 ms after the first paint, but only if no frame came before the change. Run 3 also loads each mode three times. No load of run 3 used this exception. Both failures of run 3 also fail the original check.

## B8: each load of run 3

A row stops at its first failure, so the later modes of the two failed rows did not run.

| Page and size | Mode | Load | Class change (ms) | First frame (ms) | First paint (ms) | Result |
|---|---|---|---|---|---|---|
| `/` 1280x720 | Automatic | 1 | 111.0 | 143.0 | 548 | pass |
| `/` 1280x720 | Automatic | 2 | 238.0 | 249.5 | 272 | pass |
| `/` 1280x720 | Automatic | 3 | 183.0 | 166.4 | 200 | pass |
| `/` 1280x720 | Light | 1 | 366.6 | 297.6 | 492 | pass |
| `/` 1280x720 | Light | 2 | 520.8 | 486.6 | 512 | FAIL |
| `/docs` 1280x720 | Automatic | 1 | 97.4 | 155.2 | 320 | pass |
| `/docs` 1280x720 | Automatic | 2 | 179.1 | 249.6 | 368 | pass |
| `/docs` 1280x720 | Automatic | 3 | 80.3 | 143.7 | 332 | pass |
| `/docs` 1280x720 | Light | 1 | 137.0 | 142.2 | 156 | pass |
| `/docs` 1280x720 | Light | 2 | 58.0 | 196.1 | 468 | pass |
| `/docs` 1280x720 | Light | 3 | 148.7 | 204.9 | 368 | pass |
| `/docs` 1280x720 | Dark | 1 | 75.5 | 171.8 | 376 | pass |
| `/docs` 1280x720 | Dark | 2 | 101.8 | 137.7 | 236 | pass |
| `/docs` 1280x720 | Dark | 3 | 95.1 | 146.8 | 356 | pass |
| `/docs` 1280x720 | System | 1 | 97.7 | 139.1 | 308 | pass |
| `/docs` 1280x720 | System | 2 | 76.1 | 193.4 | 364 | pass |
| `/docs` 1280x720 | System | 3 | 147.5 | 225.2 | 388 | pass |
| `/docs` 414x896 | Automatic | 1 | 318.1 | 171.0 | 204 | FAIL |

## Control: a deliberate break

The first control was void: the server sent the page without the break, and B8 gave PASS on 24 loads. Each load recorded one class change. The second control ran in the browser and gave FAIL on both loads. `flash-comparison.md` has its values.

## Result of each row

| Row | Page | Size | D-ID | Run | Result |
|---|---|---|---|---|---|
| B1 | `/` | 1280x720 | D1, D2, D4 | 3 | PASS |
| B2 | `/` | 1280x720 | D1, D2, D4, D7 | 3 | PASS |
| B3 | `/` | 1280x720 | D1, D2, D4 | 3 | PASS |
| B5 | `/` | 1280x720 | D2 | 3 | PASS |
| B6 | `/` | 1280x720 | D3 | 3 | PASS |
| B7 | `/` | 1280x720 | D4, D5 | 3 | PASS |
| B8 | `/` | 1280x720 | D4, D6, D7 | 4 | PASS |
| B9 | `/` | 1280x720 | D4, D8 | 3 | PASS |
| B11 | `/` | 1280x720 | D1, D4 | 3 | PASS |
| B12 | `/` | 1280x720 | D1, D4 | 3 | PASS |
| B13 | `/` | 1280x720 | D1, D4 | 3 | PASS |
| B1 | `/` | 414x896 | D1, D2, D4 | 3 | PASS |
| B2 | `/` | 414x896 | D1, D2, D4, D7 | 3 | PASS |
| B1 | `/docs` | 1280x720 | D1, D2, D4 | 3 | PASS |
| B2 | `/docs` | 1280x720 | D1, D2, D4, D7 | 3 | PASS |
| B3 | `/docs` | 1280x720 | D1, D2, D4 | 3 | PASS |
| B5 | `/docs` | 1280x720 | D2 | 3 | PASS |
| B6 | `/docs` | 1280x720 | D3 | 3 | PASS |
| B7 | `/docs` | 1280x720 | D4, D5 | 3 | PASS |
| B8 | `/docs` | 1280x720 | D4, D6, D7 | 4 | PASS |
| B10 | `/docs` | 1280x720 | D9 | 3 | PASS |
| B11 | `/docs` | 1280x720 | D1, D4 | 3 | PASS |
| B1 | `/docs` | 414x896 | D1, D2, D4 | 3 | PASS |
| B2 | `/docs` | 414x896 | D1, D2, D4, D7 | 3 | PASS |
| B3 | `/docs` | 414x896 | D1, D2, D4 | 3 | PASS |
| B5 | `/docs` | 414x896 | D2 | 3 | PASS |
| B6 | `/docs` | 414x896 | D3 | 3 | PASS |
| B7 | `/docs` | 414x896 | D4, D5 | 3 | PASS |
| B8 | `/docs` | 414x896 | D4, D6, D7 | 4 | PASS |
| B10 | `/docs` | 414x896 | D9 | 3 | PASS |
| B11 | `/docs` | 414x896 | D1, D4 | 3 | PASS |

Row B4 is the reload step of B1, B2, and B3. Row B10 is each `/docs` row, plus the check for one site control and no library switch.

## Commands and output

The output of `snapshot` shows the menu lines only. `<logs>` is the log folder of the run.

<details><summary>B1 / 1280x720 (D1, D2, D4): return from Light, hour 21, then reload (B4)</summary>

```text
$ agent-browser --session atr-home1280-b1 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home1280-b1 set viewport 1280 720
✓ Done
$ agent-browser --session atr-home1280-b1 set media light
✓ Done
$ agent-browser --session atr-home1280-b1 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b1 set media light
✓ Done
$ agent-browser --session atr-home1280-b1 set media light
✓ Done
$ agent-browser --session atr-home1280-b1 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b1 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-home1280-b1 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b1 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b1 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b1 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e3]
      - menuitemradio "Light" [checked=true, ref=e4]
      - menuitemradio "Dark" [checked=false, ref=e5]
      - menuitemradio "System" [checked=false, ref=e6]
$ agent-browser --session atr-home1280-b1 press Escape
✓ Done
$ agent-browser --session atr-home1280-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-home1280-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b1 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b1 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-home1280-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b1 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b1 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b1 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e8]
      - menuitemradio "Light" [checked=false, ref=e9]
      - menuitemradio "Dark" [checked=false, ref=e10]
      - menuitemradio "System" [checked=false, ref=e11]
$ agent-browser --session atr-home1280-b1 press Escape
✓ Done
$ agent-browser --session atr-home1280-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-home1280-b1 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b1 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b1 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b1 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e14]
      - menuitemradio "Light" [checked=false, ref=e15]
      - menuitemradio "Dark" [checked=false, ref=e16]
      - menuitemradio "System" [checked=false, ref=e17]
$ agent-browser --session atr-home1280-b1 press Escape
✓ Done
$ agent-browser --session atr-home1280-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B1 / 1280x720
$ agent-browser --session atr-home1280-b1 close
✓ Browser closed
```

</details>

<details><summary>B2 / 1280x720 (D1, D2, D4, D7): return from Dark, hour 12, then reload (B4)</summary>

```text
$ agent-browser --session atr-home1280-b2 open --init-script <logs>/init-12.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home1280-b2 set viewport 1280 720
✓ Done
$ agent-browser --session atr-home1280-b2 set media light
✓ Done
$ agent-browser --session atr-home1280-b2 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b2 set media light
✓ Done
$ agent-browser --session atr-home1280-b2 set media light
✓ Done
$ agent-browser --session atr-home1280-b2 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b2 storage local set theme-choice dark
✓ Done
$ agent-browser --session atr-home1280-b2 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b2 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b2 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "true",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Dark",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "dark",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b2 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e3]
      - menuitemradio "Light" [checked=false, ref=e4]
      - menuitemradio "Dark" [checked=true, ref=e5]
      - menuitemradio "System" [checked=false, ref=e6]
$ agent-browser --session atr-home1280-b2 press Escape
✓ Done
$ agent-browser --session atr-home1280-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-home1280-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b2 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b2 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-home1280-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b2 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b2 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b2 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e8]
      - menuitemradio "Light" [checked=false, ref=e9]
      - menuitemradio "Dark" [checked=false, ref=e10]
      - menuitemradio "System" [checked=false, ref=e11]
$ agent-browser --session atr-home1280-b2 press Escape
✓ Done
$ agent-browser --session atr-home1280-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-home1280-b2 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b2 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b2 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b2 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e14]
      - menuitemradio "Light" [checked=false, ref=e15]
      - menuitemradio "Dark" [checked=false, ref=e16]
      - menuitemradio "System" [checked=false, ref=e17]
$ agent-browser --session atr-home1280-b2 press Escape
✓ Done
$ agent-browser --session atr-home1280-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B2 / 1280x720
$ agent-browser --session atr-home1280-b2 close
✓ Browser closed
```

</details>

<details><summary>B3 / 1280x720 (D1, D2, D4): return from System, hour 21, then reload (B4)</summary>

```text
$ agent-browser --session atr-home1280-b3 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home1280-b3 set viewport 1280 720
✓ Done
$ agent-browser --session atr-home1280-b3 set media light
✓ Done
$ agent-browser --session atr-home1280-b3 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b3 set media light
✓ Done
$ agent-browser --session atr-home1280-b3 set media light
✓ Done
$ agent-browser --session atr-home1280-b3 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b3 storage local set theme-choice system
✓ Done
$ agent-browser --session atr-home1280-b3 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b3 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b3 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b3 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b3 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b3 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b3 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "false",
    "true"
  ],
  "class": "light",
  "control": "Theme: System (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "system",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b3 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e3]
      - menuitemradio "Light" [checked=false, ref=e4]
      - menuitemradio "Dark" [checked=false, ref=e5]
      - menuitemradio "System" [checked=true, ref=e6]
$ agent-browser --session atr-home1280-b3 press Escape
✓ Done
$ agent-browser --session atr-home1280-b3 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-home1280-b3 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b3 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b3 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b3 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b3 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b3 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-home1280-b3 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b3 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b3 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b3 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b3 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b3 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b3 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b3 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e8]
      - menuitemradio "Light" [checked=false, ref=e9]
      - menuitemradio "Dark" [checked=false, ref=e10]
      - menuitemradio "System" [checked=false, ref=e11]
$ agent-browser --session atr-home1280-b3 press Escape
✓ Done
$ agent-browser --session atr-home1280-b3 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-home1280-b3 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b3 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b3 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b3 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b3 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b3 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b3 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b3 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e14]
      - menuitemradio "Light" [checked=false, ref=e15]
      - menuitemradio "Dark" [checked=false, ref=e16]
      - menuitemradio "System" [checked=false, ref=e17]
$ agent-browser --session atr-home1280-b3 press Escape
✓ Done
$ agent-browser --session atr-home1280-b3 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B3 / 1280x720
$ agent-browser --session atr-home1280-b3 close
✓ Browser closed
```

</details>

<details><summary>B5 / 1280x720 (D2): return with legacy keys</summary>

```text
$ agent-browser --session atr-home1280-b5 open --init-script <logs>/init-12.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home1280-b5 set viewport 1280 720
✓ Done
$ agent-browser --session atr-home1280-b5 set media light
✓ Done
$ agent-browser --session atr-home1280-b5 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b5 set media light
✓ Done
$ agent-browser --session atr-home1280-b5 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b5 storage local set theme dark
✓ Done
$ agent-browser --session atr-home1280-b5 storage local set theme-auto light
✓ Done
$ agent-browser --session atr-home1280-b5 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b5 eval '(()=>{try{return localStorage.getItem("theme-choice")}catch(e){return "blocked"}})()'
"dark"
check key before the selection: equal
$ agent-browser --session atr-home1280-b5 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b5 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b5 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b5 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b5 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b5 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b5 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-home1280-b5 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b5 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b5 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b5 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b5 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b5 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b5 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b5 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b5 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b5 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e3]
      - menuitemradio "Light" [checked=false, ref=e4]
      - menuitemradio "Dark" [checked=false, ref=e5]
      - menuitemradio "System" [checked=false, ref=e6]
$ agent-browser --session atr-home1280-b5 press Escape
✓ Done
$ agent-browser --session atr-home1280-b5 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the reload: equal
PASS B5 / 1280x720
$ agent-browser --session atr-home1280-b5 close
✓ Browser closed
```

</details>

<details><summary>B6 / 1280x720 (D3): second tab</summary>

```text
$ agent-browser --session atr-home1280-b6 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home1280-b6 set viewport 1280 720
✓ Done
$ agent-browser --session atr-home1280-b6 set media light
✓ Done
$ agent-browser --session atr-home1280-b6 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b6 set media light
✓ Done
$ agent-browser --session atr-home1280-b6 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b6 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-home1280-b6 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b6 tab new --label two http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b6 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b6 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b6 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b6 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b6 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b6 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b6 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e3]
      - menuitemradio "Light" [checked=true, ref=e4]
      - menuitemradio "Dark" [checked=false, ref=e5]
      - menuitemradio "System" [checked=false, ref=e6]
$ agent-browser --session atr-home1280-b6 press Escape
✓ Done
$ agent-browser --session atr-home1280-b6 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check tab 2 before: equal
$ agent-browser --session atr-home1280-b6 tab t1
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b6 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b6 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b6 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b6 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b6 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b6 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-home1280-b6 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b6 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b6 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b6 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b6 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b6 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b6 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b6 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e10]
      - menuitemradio "Light" [checked=false, ref=e11]
      - menuitemradio "Dark" [checked=false, ref=e12]
      - menuitemradio "System" [checked=false, ref=e13]
$ agent-browser --session atr-home1280-b6 press Escape
✓ Done
$ agent-browser --session atr-home1280-b6 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check tab 1 after: equal
$ agent-browser --session atr-home1280-b6 tab two
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b6 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b6 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b6 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b6 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b6 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b6 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b6 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e15]
      - menuitemradio "Light" [checked=false, ref=e16]
      - menuitemradio "Dark" [checked=false, ref=e17]
      - menuitemradio "System" [checked=false, ref=e18]
$ agent-browser --session atr-home1280-b6 press Escape
✓ Done
$ agent-browser --session atr-home1280-b6 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check tab 2 after: equal
$ agent-browser --session atr-home1280-b6 tab close two
✓ Tab [t2] closed
$ agent-browser --session atr-home1280-b6 tab t1
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
PASS B6 / 1280x720
$ agent-browser --session atr-home1280-b6 close
✓ Browser closed
```

</details>

<details><summary>B7 / 1280x720 (D4, D5): keyboard only</summary>

```text
$ agent-browser --session atr-home1280-b7 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home1280-b7 set viewport 1280 720
✓ Done
$ agent-browser --session atr-home1280-b7 set media light
✓ Done
$ agent-browser --session atr-home1280-b7 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b7 set media light
✓ Done
$ agent-browser --session atr-home1280-b7 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b7 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b7 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b7 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
false
$ agent-browser --session atr-home1280-b7 press Tab
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
false
$ agent-browser --session atr-home1280-b7 press Tab
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
false
$ agent-browser --session atr-home1280-b7 press Tab
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
false
$ agent-browser --session atr-home1280-b7 press Tab
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
false
$ agent-browser --session atr-home1280-b7 press Tab
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
false
$ agent-browser --session atr-home1280-b7 press Tab
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
false
$ agent-browser --session atr-home1280-b7 press Tab
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
false
$ agent-browser --session atr-home1280-b7 press Tab
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
false
$ agent-browser --session atr-home1280-b7 press Tab
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
false
$ agent-browser --session atr-home1280-b7 press Tab
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
true
$ agent-browser --session atr-home1280-b7 press Enter
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement.closest('[role="menu"]')!==null'
true
$ agent-browser --session atr-home1280-b7 press Home
✓ Done
$ agent-browser --session atr-home1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()==="Automatic"'
true
$ agent-browser --session atr-home1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()'
"Automatic"
$ agent-browser --session atr-home1280-b7 press ArrowDown
✓ Done
$ agent-browser --session atr-home1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()!=="Automatic"'
true
$ agent-browser --session atr-home1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()'
"Light"
$ agent-browser --session atr-home1280-b7 press ArrowDown
✓ Done
$ agent-browser --session atr-home1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()!=="Light"'
true
$ agent-browser --session atr-home1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()'
"Dark"
$ agent-browser --session atr-home1280-b7 press ArrowDown
✓ Done
$ agent-browser --session atr-home1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()!=="Dark"'
true
$ agent-browser --session atr-home1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()'
"System"
check focus order: equal
$ agent-browser --session atr-home1280-b7 press Enter
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b7 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b7 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b7 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b7 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b7 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b7 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "false",
    "true"
  ],
  "class": "light",
  "control": "Theme: System (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "system",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b7 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e3]
      - menuitemradio "Light" [checked=false, ref=e4]
      - menuitemradio "Dark" [checked=false, ref=e5]
      - menuitemradio "System" [checked=true, ref=e6]
$ agent-browser --session atr-home1280-b7 press Escape
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after Enter on System: equal
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
true
$ agent-browser --session atr-home1280-b7 press Enter
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement.closest('[role="menu"]')!==null'
true
$ agent-browser --session atr-home1280-b7 press Home
✓ Done
$ agent-browser --session atr-home1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()==="Automatic"'
true
$ agent-browser --session atr-home1280-b7 press Enter
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_3qhbt7b_"]')'
true
$ agent-browser --session atr-home1280-b7 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b7 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b7 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b7 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b7 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b7 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b7 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e8]
      - menuitemradio "Light" [checked=false, ref=e9]
      - menuitemradio "Dark" [checked=false, ref=e10]
      - menuitemradio "System" [checked=false, ref=e11]
$ agent-browser --session atr-home1280-b7 press Escape
✓ Done
$ agent-browser --session atr-home1280-b7 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after Enter on Automatic: equal
PASS B7 / 1280x720
$ agent-browser --session atr-home1280-b7 close
✓ Browser closed
```

</details>

<details><summary>B8 / 1280x720 (D4, D6, D7): load in each mode: no flash, no hydration error</summary>

```text
$ agent-browser --session atr-home1280-b8 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home1280-b8 set viewport 1280 720
✓ Done
$ agent-browser --session atr-home1280-b8 set media light
✓ Done
$ agent-browser --session atr-home1280-b8 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b8 set media light
✓ Done
$ agent-browser --session atr-home1280-b8 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b8 errors --clear
$ agent-browser --session atr-home1280-b8 console --clear
✓ Console log cleared
$ agent-browser --session atr-home1280-b8 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 96.1000000005588,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 150.1000000005588,
  "paint": 384
}
check Automatic load 1: 1 class change(s), last at 96.1 ms, first frame 150.1 ms, first paint 384 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-home1280-b8 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 236.1000000005588,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 275,
  "paint": 896
}
check Automatic load 2: 1 class change(s), last at 236.1 ms, first frame 275.0 ms, first paint 896 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-home1280-b8 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 435,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 445.5999999996274,
  "paint": 464
}
check Automatic load 3: 1 class change(s), last at 435.0 ms, first frame 445.6 ms, first paint 464 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b8 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b8 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e3]
      - menuitemradio "Light" [checked=false, ref=e4]
      - menuitemradio "Dark" [checked=false, ref=e5]
      - menuitemradio "System" [checked=false, ref=e6]
$ agent-browser --session atr-home1280-b8 press Escape
✓ Done
$ agent-browser --session atr-home1280-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check Automatic: equal
$ agent-browser --session atr-home1280-b8 errors
$ agent-browser --session atr-home1280-b8 console
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ AGENT_BROWSER_SESSION=atr-home1280-b8 bash annotate-screenshot.sh '<logs>/B8-automatic.png' '[role="menuitemradio"][aria-checked="true"]=checked option' '[role="menuitemradio"]:first-child span[id] + span[id]=rule copy'
Callouts: 1 is checked option. 2 is rule copy.
$ agent-browser --session atr-home1280-b8 press Escape
✓ Done
$ agent-browser --session atr-home1280-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b8 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b8 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-home1280-b8 errors --clear
$ agent-browser --session atr-home1280-b8 console --clear
✓ Console log cleared
$ agent-browser --session atr-home1280-b8 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 253.09999999962747,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 211,
  "paint": 252
}
check Light load 1: 1 class change(s), last at 253.1 ms, first frame 211.0 ms, first paint 252 ms (4 ms clock step): AFTER THE FIRST PAINT
$ agent-browser --session atr-home1280-b8 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 251.8999999994412,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 245.79999999981376,
  "paint": 252
}
check Light load 2: 1 class change(s), last at 251.9 ms, first frame 245.8 ms, first paint 252 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-home1280-b8 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 237.30000000074503,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 228.70000000018624,
  "paint": 240
}
check Light load 3: 1 class change(s), last at 237.3 ms, first frame 228.7 ms, first paint 240 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b8 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b8 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e10]
      - menuitemradio "Light" [checked=true, ref=e11]
      - menuitemradio "Dark" [checked=false, ref=e12]
      - menuitemradio "System" [checked=false, ref=e13]
$ agent-browser --session atr-home1280-b8 press Escape
✓ Done
$ agent-browser --session atr-home1280-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check Light: equal
$ agent-browser --session atr-home1280-b8 errors
$ agent-browser --session atr-home1280-b8 console
$ agent-browser --session atr-home1280-b8 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b8 storage local set theme-choice dark
✓ Done
$ agent-browser --session atr-home1280-b8 errors --clear
$ agent-browser --session atr-home1280-b8 console --clear
✓ Console log cleared
$ agent-browser --session atr-home1280-b8 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 165.3999999994412,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 168.29999999981374,
  "paint": 180
}
check Dark load 1: 1 class change(s), last at 165.4 ms, first frame 168.3 ms, first paint 180 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-home1280-b8 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 337.8999999994412,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 347.09999999962747,
  "paint": 840
}
check Dark load 2: 1 class change(s), last at 337.9 ms, first frame 347.1 ms, first paint 840 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-home1280-b8 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 153.90000000037253,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 178.1000000005588,
  "paint": 216
}
check Dark load 3: 1 class change(s), last at 153.9 ms, first frame 178.1 ms, first paint 216 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b8 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "true",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Dark",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "dark",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b8 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e17]
      - menuitemradio "Light" [checked=false, ref=e18]
      - menuitemradio "Dark" [checked=true, ref=e19]
      - menuitemradio "System" [checked=false, ref=e20]
$ agent-browser --session atr-home1280-b8 press Escape
✓ Done
$ agent-browser --session atr-home1280-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check Dark: equal
$ agent-browser --session atr-home1280-b8 errors
$ agent-browser --session atr-home1280-b8 console
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ AGENT_BROWSER_SESSION=atr-home1280-b8 bash annotate-screenshot.sh '<logs>/B8-dark.png' '[role="menuitemradio"][aria-checked="true"]=checked option' '[role="menuitemradio"]:first-child span[id] + span[id]=rule copy'
Callouts: 1 is checked option. 2 is rule copy.
$ agent-browser --session atr-home1280-b8 press Escape
✓ Done
$ agent-browser --session atr-home1280-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b8 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b8 storage local set theme-choice system
✓ Done
$ agent-browser --session atr-home1280-b8 errors --clear
$ agent-browser --session atr-home1280-b8 console --clear
✓ Console log cleared
$ agent-browser --session atr-home1280-b8 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 168,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 189.79999999981376,
  "paint": 732
}
check System load 1: 1 class change(s), last at 168.0 ms, first frame 189.8 ms, first paint 732 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-home1280-b8 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 417.19999999925494,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 444.29999999981374,
  "paint": 1376
}
check System load 2: 1 class change(s), last at 417.2 ms, first frame 444.3 ms, first paint 1376 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-home1280-b8 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 226.5,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 220.29999999981376,
  "paint": 228
}
check System load 3: 1 class change(s), last at 226.5 ms, first frame 220.3 ms, first paint 228 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-home1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b8 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b8 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "false",
    "true"
  ],
  "class": "light",
  "control": "Theme: System (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "system",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b8 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e24]
      - menuitemradio "Light" [checked=false, ref=e25]
      - menuitemradio "Dark" [checked=false, ref=e26]
      - menuitemradio "System" [checked=true, ref=e27]
$ agent-browser --session atr-home1280-b8 press Escape
✓ Done
$ agent-browser --session atr-home1280-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check System: equal
$ agent-browser --session atr-home1280-b8 errors
$ agent-browser --session atr-home1280-b8 console
PASS B8 / 1280x720
$ agent-browser --session atr-home1280-b8 close
✓ Browser closed
```

</details>

<details><summary>B9 / 1280x720 (D4, D8): System follows the device</summary>

```text
$ agent-browser --session atr-home1280-b9 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home1280-b9 set viewport 1280 720
✓ Done
$ agent-browser --session atr-home1280-b9 set media light
✓ Done
$ agent-browser --session atr-home1280-b9 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b9 set media light
✓ Done
$ agent-browser --session atr-home1280-b9 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b9 storage local set theme-choice system
✓ Done
$ agent-browser --session atr-home1280-b9 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b9 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b9 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b9 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b9 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b9 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b9 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b9 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "false",
    "true"
  ],
  "class": "light",
  "control": "Theme: System (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "system",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b9 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e3]
      - menuitemradio "Light" [checked=false, ref=e4]
      - menuitemradio "Dark" [checked=false, ref=e5]
      - menuitemradio "System" [checked=true, ref=e6]
$ agent-browser --session atr-home1280-b9 press Escape
✓ Done
$ agent-browser --session atr-home1280-b9 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before: equal
$ agent-browser --session atr-home1280-b9 set media dark
✓ Done
$ agent-browser --session atr-home1280-b9 eval 'document.documentElement.classList.contains("dark")'
true
$ agent-browser --session atr-home1280-b9 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b9 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b9 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b9 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b9 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b9 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b9 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "false",
    "true"
  ],
  "class": "dark",
  "control": "Theme: System (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "system",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b9 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e8]
      - menuitemradio "Light" [checked=false, ref=e9]
      - menuitemradio "Dark" [checked=false, ref=e10]
      - menuitemradio "System" [checked=true, ref=e11]
$ agent-browser --session atr-home1280-b9 press Escape
✓ Done
$ agent-browser --session atr-home1280-b9 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after: equal
PASS B9 / 1280x720
$ agent-browser --session atr-home1280-b9 close
✓ Browser closed
```

</details>

<details><summary>B11 / 1280x720 (D1, D4): return from Light, hour 12, device dark, then reload</summary>

```text
$ agent-browser --session atr-home1280-b11 open --init-script <logs>/init-12.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home1280-b11 set viewport 1280 720
✓ Done
$ agent-browser --session atr-home1280-b11 set media light
✓ Done
$ agent-browser --session atr-home1280-b11 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b11 set media light
✓ Done
$ agent-browser --session atr-home1280-b11 set media dark
✓ Done
$ agent-browser --session atr-home1280-b11 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b11 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-home1280-b11 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b11 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b11 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b11 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b11 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b11 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b11 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b11 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e3]
      - menuitemradio "Light" [checked=true, ref=e4]
      - menuitemradio "Dark" [checked=false, ref=e5]
      - menuitemradio "System" [checked=false, ref=e6]
$ agent-browser --session atr-home1280-b11 press Escape
✓ Done
$ agent-browser --session atr-home1280-b11 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-home1280-b11 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b11 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b11 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b11 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b11 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b11 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-home1280-b11 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b11 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b11 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b11 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b11 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b11 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b11 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b11 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e8]
      - menuitemradio "Light" [checked=false, ref=e9]
      - menuitemradio "Dark" [checked=false, ref=e10]
      - menuitemradio "System" [checked=false, ref=e11]
$ agent-browser --session atr-home1280-b11 press Escape
✓ Done
$ agent-browser --session atr-home1280-b11 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-home1280-b11 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b11 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b11 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b11 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b11 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b11 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b11 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b11 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e14]
      - menuitemradio "Light" [checked=false, ref=e15]
      - menuitemradio "Dark" [checked=false, ref=e16]
      - menuitemradio "System" [checked=false, ref=e17]
$ agent-browser --session atr-home1280-b11 press Escape
✓ Done
$ agent-browser --session atr-home1280-b11 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B11 / 1280x720
$ agent-browser --session atr-home1280-b11 close
✓ Browser closed
```

</details>

<details><summary>B12 / 1280x720 (D1, D4): blocked storage</summary>

```text
$ agent-browser --session atr-home1280-b12 open --init-script <logs>/init-12-blocked.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home1280-b12 set viewport 1280 720
✓ Done
$ agent-browser --session atr-home1280-b12 set media light
✓ Done
$ agent-browser --session atr-home1280-b12 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b12 errors --clear
$ agent-browser --session atr-home1280-b12 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b12 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b12 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b12 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b12 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b12 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b12 click '[role="menuitemradio"]:nth-child(3)'
✓ Done
$ agent-browser --session atr-home1280-b12 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b12 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b12 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b12 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b12 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b12 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b12 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b12 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "true",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Dark",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "blocked",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b12 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e3]
      - menuitemradio "Light" [checked=false, ref=e4]
      - menuitemradio "Dark" [checked=true, ref=e5]
      - menuitemradio "System" [checked=false, ref=e6]
$ agent-browser --session atr-home1280-b12 press Escape
✓ Done
$ agent-browser --session atr-home1280-b12 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after Dark: equal
$ agent-browser --session atr-home1280-b12 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b12 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b12 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b12 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b12 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b12 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b12 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-home1280-b12 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b12 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b12 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b12 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b12 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b12 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b12 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b12 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "blocked",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b12 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e8]
      - menuitemradio "Light" [checked=false, ref=e9]
      - menuitemradio "Dark" [checked=false, ref=e10]
      - menuitemradio "System" [checked=false, ref=e11]
$ agent-browser --session atr-home1280-b12 press Escape
✓ Done
$ agent-browser --session atr-home1280-b12 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after Automatic: equal
$ agent-browser --session atr-home1280-b12 errors --json
{"success":true,"data":{"errors":[],"lifecycle":{"effectiveLaunch":{"browserLaunched":true,"engine":"chrome","launchHash":2583820723564980518},"launched":false,"relaunchedBrowser":false,"restartedBackground":false,"restoreStatus":"not_configured","reused":true,"saveStatus":"not_attempted"}},"error":null}
check page errors: equal
PASS B12 / 1280x720
$ agent-browser --session atr-home1280-b12 close
✓ Browser closed
```

</details>

<details><summary>B13 / 1280x720 (D1, D4): selection of the checked Automatic option</summary>

```text
$ agent-browser --session atr-home1280-b13 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home1280-b13 set viewport 1280 720
✓ Done
$ agent-browser --session atr-home1280-b13 set media light
✓ Done
$ agent-browser --session atr-home1280-b13 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home1280-b13 set media light
✓ Done
$ agent-browser --session atr-home1280-b13 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home1280-b13 reload
http://localhost:3000/
$ agent-browser --session atr-home1280-b13 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b13 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b13 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b13 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b13 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b13 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b13 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b13 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e3]
      - menuitemradio "Light" [checked=false, ref=e4]
      - menuitemradio "Dark" [checked=false, ref=e5]
      - menuitemradio "System" [checked=false, ref=e6]
$ agent-browser --session atr-home1280-b13 press Escape
✓ Done
$ agent-browser --session atr-home1280-b13 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before: equal
$ agent-browser --session atr-home1280-b13 eval '(Date.prototype.getHours=()=>12,true)'
true
$ agent-browser --session atr-home1280-b13 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b13 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b13 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b13 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b13 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b13 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b13 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-home1280-b13 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home1280-b13 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home1280-b13 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_3qhbt7b_"
$ agent-browser --session atr-home1280-b13 click '[id="radix-_R_3qhbt7b_"]'
✓ Done
$ agent-browser --session atr-home1280-b13 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home1280-b13 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home1280-b13 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home1280-b13 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home1280-b13 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e8]
      - menuitemradio "Light" [checked=false, ref=e9]
      - menuitemradio "Dark" [checked=false, ref=e10]
      - menuitemradio "System" [checked=false, ref=e11]
$ agent-browser --session atr-home1280-b13 press Escape
✓ Done
$ agent-browser --session atr-home1280-b13 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after: equal
PASS B13 / 1280x720
$ agent-browser --session atr-home1280-b13 close
✓ Browser closed
```

</details>

<details><summary>B1 / 414x896 (D1, D2, D4): return from Light, hour 21, then reload (B4)</summary>

```text
$ agent-browser --session atr-home414-b1 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home414-b1 set viewport 414 896
✓ Done
$ agent-browser --session atr-home414-b1 set media light
✓ Done
$ agent-browser --session atr-home414-b1 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home414-b1 set media light
✓ Done
$ agent-browser --session atr-home414-b1 set media light
✓ Done
$ agent-browser --session atr-home414-b1 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home414-b1 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-home414-b1 reload
http://localhost:3000/
$ agent-browser --session atr-home414-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home414-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_2uhbt7b_"
$ agent-browser --session atr-home414-b1 click '[id="radix-_R_2uhbt7b_"]'
✓ Done
$ agent-browser --session atr-home414-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home414-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home414-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home414-b1 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home414-b1 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e3]
      - menuitemradio "Light" [checked=true, ref=e4]
      - menuitemradio "Dark" [checked=false, ref=e5]
      - menuitemradio "System" [checked=false, ref=e6]
$ agent-browser --session atr-home414-b1 press Escape
✓ Done
$ agent-browser --session atr-home414-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-home414-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home414-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_2uhbt7b_"
$ agent-browser --session atr-home414-b1 click '[id="radix-_R_2uhbt7b_"]'
✓ Done
$ agent-browser --session atr-home414-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home414-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home414-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home414-b1 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-home414-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home414-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home414-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_2uhbt7b_"
$ agent-browser --session atr-home414-b1 click '[id="radix-_R_2uhbt7b_"]'
✓ Done
$ agent-browser --session atr-home414-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home414-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home414-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home414-b1 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home414-b1 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e8]
      - menuitemradio "Light" [checked=false, ref=e9]
      - menuitemradio "Dark" [checked=false, ref=e10]
      - menuitemradio "System" [checked=false, ref=e11]
$ agent-browser --session atr-home414-b1 press Escape
✓ Done
$ agent-browser --session atr-home414-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-home414-b1 reload
http://localhost:3000/
$ agent-browser --session atr-home414-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home414-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_2uhbt7b_"
$ agent-browser --session atr-home414-b1 click '[id="radix-_R_2uhbt7b_"]'
✓ Done
$ agent-browser --session atr-home414-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home414-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home414-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home414-b1 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home414-b1 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e14]
      - menuitemradio "Light" [checked=false, ref=e15]
      - menuitemradio "Dark" [checked=false, ref=e16]
      - menuitemradio "System" [checked=false, ref=e17]
$ agent-browser --session atr-home414-b1 press Escape
✓ Done
$ agent-browser --session atr-home414-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B1 / 414x896
$ agent-browser --session atr-home414-b1 close
✓ Browser closed
```

</details>

<details><summary>B2 / 414x896 (D1, D2, D4, D7): return from Dark, hour 12, then reload (B4)</summary>

```text
$ agent-browser --session atr-home414-b2 open --init-script <logs>/init-12.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-home414-b2 set viewport 414 896
✓ Done
$ agent-browser --session atr-home414-b2 set media light
✓ Done
$ agent-browser --session atr-home414-b2 open http://localhost:3000/
✓ AGRO by Mifune: a portable home for autonomous coding agents
  http://localhost:3000/
$ agent-browser --session atr-home414-b2 set media light
✓ Done
$ agent-browser --session atr-home414-b2 set media light
✓ Done
$ agent-browser --session atr-home414-b2 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-home414-b2 storage local set theme-choice dark
✓ Done
$ agent-browser --session atr-home414-b2 reload
http://localhost:3000/
$ agent-browser --session atr-home414-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home414-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_2uhbt7b_"
$ agent-browser --session atr-home414-b2 click '[id="radix-_R_2uhbt7b_"]'
✓ Done
$ agent-browser --session atr-home414-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home414-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home414-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home414-b2 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "true",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Dark",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "dark",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home414-b2 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e3]
      - menuitemradio "Light" [checked=false, ref=e4]
      - menuitemradio "Dark" [checked=true, ref=e5]
      - menuitemradio "System" [checked=false, ref=e6]
$ agent-browser --session atr-home414-b2 press Escape
✓ Done
$ agent-browser --session atr-home414-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-home414-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home414-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_2uhbt7b_"
$ agent-browser --session atr-home414-b2 click '[id="radix-_R_2uhbt7b_"]'
✓ Done
$ agent-browser --session atr-home414-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home414-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home414-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home414-b2 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-home414-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-home414-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home414-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_2uhbt7b_"
$ agent-browser --session atr-home414-b2 click '[id="radix-_R_2uhbt7b_"]'
✓ Done
$ agent-browser --session atr-home414-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home414-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home414-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home414-b2 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home414-b2 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e8]
      - menuitemradio "Light" [checked=false, ref=e9]
      - menuitemradio "Dark" [checked=false, ref=e10]
      - menuitemradio "System" [checked=false, ref=e11]
$ agent-browser --session atr-home414-b2 press Escape
✓ Done
$ agent-browser --session atr-home414-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-home414-b2 reload
http://localhost:3000/
$ agent-browser --session atr-home414-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-home414-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_2uhbt7b_"
$ agent-browser --session atr-home414-b2 click '[id="radix-_R_2uhbt7b_"]'
✓ Done
$ agent-browser --session atr-home414-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-home414-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-home414-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-home414-b2 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-home414-b2 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e14]
      - menuitemradio "Light" [checked=false, ref=e15]
      - menuitemradio "Dark" [checked=false, ref=e16]
      - menuitemradio "System" [checked=false, ref=e17]
$ agent-browser --session atr-home414-b2 press Escape
✓ Done
$ agent-browser --session atr-home414-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B2 / 414x896
$ agent-browser --session atr-home414-b2 close
✓ Browser closed
```

</details>

<details><summary>B1 /docs 1280x720 (D1, D2, D4): return from Light, hour 21, then reload (B4)</summary>

```text
$ agent-browser --session atr-docs1280-b1 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs1280-b1 set viewport 1280 720
✓ Done
$ agent-browser --session atr-docs1280-b1 set media light
✓ Done
$ agent-browser --session atr-docs1280-b1 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b1 set media light
✓ Done
$ agent-browser --session atr-docs1280-b1 set media light
✓ Done
$ agent-browser --session atr-docs1280-b1 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs1280-b1 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-docs1280-b1 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b1 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b1 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b1 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e5]
      - menuitemradio "Light" [checked=true, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=false, ref=e8]
$ agent-browser --session atr-docs1280-b1 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-docs1280-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b1 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b1 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-docs1280-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs1280-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b1 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b1 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b1 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e13]
      - menuitemradio "Light" [checked=false, ref=e14]
      - menuitemradio "Dark" [checked=false, ref=e15]
      - menuitemradio "System" [checked=false, ref=e16]
$ agent-browser --session atr-docs1280-b1 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-docs1280-b1 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b1 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b1 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b1 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e21]
      - menuitemradio "Light" [checked=false, ref=e22]
      - menuitemradio "Dark" [checked=false, ref=e23]
      - menuitemradio "System" [checked=false, ref=e24]
$ agent-browser --session atr-docs1280-b1 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B1 /docs 1280x720
$ agent-browser --session atr-docs1280-b1 close
✓ Browser closed
```

</details>

<details><summary>B2 /docs 1280x720 (D1, D2, D4, D7): return from Dark, hour 12, then reload (B4)</summary>

```text
$ agent-browser --session atr-docs1280-b2 open --init-script <logs>/init-12.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs1280-b2 set viewport 1280 720
✓ Done
$ agent-browser --session atr-docs1280-b2 set media light
✓ Done
$ agent-browser --session atr-docs1280-b2 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b2 set media light
✓ Done
$ agent-browser --session atr-docs1280-b2 set media light
✓ Done
$ agent-browser --session atr-docs1280-b2 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs1280-b2 storage local set theme-choice dark
✓ Done
$ agent-browser --session atr-docs1280-b2 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b2 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b2 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "true",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Dark",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "dark",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b2 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e5]
      - menuitemradio "Light" [checked=false, ref=e6]
      - menuitemradio "Dark" [checked=true, ref=e7]
      - menuitemradio "System" [checked=false, ref=e8]
$ agent-browser --session atr-docs1280-b2 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-docs1280-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b2 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b2 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-docs1280-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs1280-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b2 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b2 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b2 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e13]
      - menuitemradio "Light" [checked=false, ref=e14]
      - menuitemradio "Dark" [checked=false, ref=e15]
      - menuitemradio "System" [checked=false, ref=e16]
$ agent-browser --session atr-docs1280-b2 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-docs1280-b2 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b2 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b2 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b2 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e21]
      - menuitemradio "Light" [checked=false, ref=e22]
      - menuitemradio "Dark" [checked=false, ref=e23]
      - menuitemradio "System" [checked=false, ref=e24]
$ agent-browser --session atr-docs1280-b2 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B2 /docs 1280x720
$ agent-browser --session atr-docs1280-b2 close
✓ Browser closed
```

</details>

<details><summary>B3 /docs 1280x720 (D1, D2, D4): return from System, hour 21, then reload (B4)</summary>

```text
$ agent-browser --session atr-docs1280-b3 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs1280-b3 set viewport 1280 720
✓ Done
$ agent-browser --session atr-docs1280-b3 set media light
✓ Done
$ agent-browser --session atr-docs1280-b3 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b3 set media light
✓ Done
$ agent-browser --session atr-docs1280-b3 set media light
✓ Done
$ agent-browser --session atr-docs1280-b3 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs1280-b3 storage local set theme-choice system
✓ Done
$ agent-browser --session atr-docs1280-b3 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b3 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b3 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b3 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b3 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b3 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b3 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "false",
    "true"
  ],
  "class": "light",
  "control": "Theme: System (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "system",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b3 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e5]
      - menuitemradio "Light" [checked=false, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=true, ref=e8]
$ agent-browser --session atr-docs1280-b3 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b3 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-docs1280-b3 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b3 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b3 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b3 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b3 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b3 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-docs1280-b3 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs1280-b3 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b3 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b3 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b3 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b3 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b3 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b3 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e13]
      - menuitemradio "Light" [checked=false, ref=e14]
      - menuitemradio "Dark" [checked=false, ref=e15]
      - menuitemradio "System" [checked=false, ref=e16]
$ agent-browser --session atr-docs1280-b3 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b3 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-docs1280-b3 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b3 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b3 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b3 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b3 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b3 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b3 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b3 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e21]
      - menuitemradio "Light" [checked=false, ref=e22]
      - menuitemradio "Dark" [checked=false, ref=e23]
      - menuitemradio "System" [checked=false, ref=e24]
$ agent-browser --session atr-docs1280-b3 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b3 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B3 /docs 1280x720
$ agent-browser --session atr-docs1280-b3 close
✓ Browser closed
```

</details>

<details><summary>B5 /docs 1280x720 (D2): return with legacy keys</summary>

```text
$ agent-browser --session atr-docs1280-b5 open --init-script <logs>/init-12.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs1280-b5 set viewport 1280 720
✓ Done
$ agent-browser --session atr-docs1280-b5 set media light
✓ Done
$ agent-browser --session atr-docs1280-b5 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b5 set media light
✓ Done
$ agent-browser --session atr-docs1280-b5 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs1280-b5 storage local set theme dark
✓ Done
$ agent-browser --session atr-docs1280-b5 storage local set theme-auto light
✓ Done
$ agent-browser --session atr-docs1280-b5 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b5 eval '(()=>{try{return localStorage.getItem("theme-choice")}catch(e){return "blocked"}})()'
"dark"
check key before the selection: equal
$ agent-browser --session atr-docs1280-b5 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b5 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b5 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b5 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b5 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b5 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b5 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-docs1280-b5 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs1280-b5 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b5 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b5 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b5 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b5 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b5 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b5 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b5 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b5 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e5]
      - menuitemradio "Light" [checked=false, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=false, ref=e8]
$ agent-browser --session atr-docs1280-b5 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b5 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the reload: equal
PASS B5 /docs 1280x720
$ agent-browser --session atr-docs1280-b5 close
✓ Browser closed
```

</details>

<details><summary>B6 /docs 1280x720 (D3): second tab</summary>

```text
$ agent-browser --session atr-docs1280-b6 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs1280-b6 set viewport 1280 720
✓ Done
$ agent-browser --session atr-docs1280-b6 set media light
✓ Done
$ agent-browser --session atr-docs1280-b6 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b6 set media light
✓ Done
$ agent-browser --session atr-docs1280-b6 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs1280-b6 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-docs1280-b6 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b6 tab new --label two http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b6 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b6 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b6 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b6 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b6 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b6 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b6 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e5]
      - menuitemradio "Light" [checked=true, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=false, ref=e8]
$ agent-browser --session atr-docs1280-b6 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b6 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check tab 2 before: equal
$ agent-browser --session atr-docs1280-b6 tab t1
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b6 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b6 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b6 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b6 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b6 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b6 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-docs1280-b6 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs1280-b6 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b6 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b6 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b6 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b6 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b6 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b6 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e17]
      - menuitemradio "Light" [checked=false, ref=e18]
      - menuitemradio "Dark" [checked=false, ref=e19]
      - menuitemradio "System" [checked=false, ref=e20]
$ agent-browser --session atr-docs1280-b6 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b6 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check tab 1 after: equal
$ agent-browser --session atr-docs1280-b6 tab two
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b6 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b6 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b6 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b6 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b6 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b6 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b6 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e25]
      - menuitemradio "Light" [checked=false, ref=e26]
      - menuitemradio "Dark" [checked=false, ref=e27]
      - menuitemradio "System" [checked=false, ref=e28]
$ agent-browser --session atr-docs1280-b6 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b6 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check tab 2 after: equal
$ agent-browser --session atr-docs1280-b6 tab close two
✓ Tab [t2] closed
$ agent-browser --session atr-docs1280-b6 tab t1
✓ Introduction | Mifune
  http://localhost:3000/docs
PASS B6 /docs 1280x720
$ agent-browser --session atr-docs1280-b6 close
✓ Browser closed
```

</details>

<details><summary>B7 /docs 1280x720 (D4, D5): keyboard only</summary>

```text
$ agent-browser --session atr-docs1280-b7 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs1280-b7 set viewport 1280 720
✓ Done
$ agent-browser --session atr-docs1280-b7 set media light
✓ Done
$ agent-browser --session atr-docs1280-b7 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b7 set media light
✓ Done
$ agent-browser --session atr-docs1280-b7 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs1280-b7 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b7 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
false
$ agent-browser --session atr-docs1280-b7 press Tab
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
true
$ agent-browser --session atr-docs1280-b7 press Enter
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement.closest('[role="menu"]')!==null'
true
$ agent-browser --session atr-docs1280-b7 press Home
✓ Done
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()==="Automatic"'
true
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()'
"Automatic"
$ agent-browser --session atr-docs1280-b7 press ArrowDown
✓ Done
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()!=="Automatic"'
true
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()'
"Light"
$ agent-browser --session atr-docs1280-b7 press ArrowDown
✓ Done
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()!=="Light"'
true
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()'
"Dark"
$ agent-browser --session atr-docs1280-b7 press ArrowDown
✓ Done
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()!=="Dark"'
true
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()'
"System"
check focus order: equal
$ agent-browser --session atr-docs1280-b7 press Enter
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b7 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b7 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b7 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "false",
    "true"
  ],
  "class": "light",
  "control": "Theme: System (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "system",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b7 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e5]
      - menuitemradio "Light" [checked=false, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=true, ref=e8]
$ agent-browser --session atr-docs1280-b7 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after Enter on System: equal
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
true
$ agent-browser --session atr-docs1280-b7 press Enter
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement.closest('[role="menu"]')!==null'
true
$ agent-browser --session atr-docs1280-b7 press Home
✓ Done
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()==="Automatic"'
true
$ agent-browser --session atr-docs1280-b7 press Enter
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs1280-b7 eval 'document.activeElement===document.querySelector('[id="radix-_R_qslqbt7b_"]')'
true
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b7 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b7 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b7 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b7 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b7 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e13]
      - menuitemradio "Light" [checked=false, ref=e14]
      - menuitemradio "Dark" [checked=false, ref=e15]
      - menuitemradio "System" [checked=false, ref=e16]
$ agent-browser --session atr-docs1280-b7 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b7 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after Enter on Automatic: equal
PASS B7 /docs 1280x720
$ agent-browser --session atr-docs1280-b7 close
✓ Browser closed
```

</details>

<details><summary>B8 /docs 1280x720 (D4, D6, D7): load in each mode: no flash, no hydration error</summary>

```text
$ agent-browser --session atr-docs1280-b8 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs1280-b8 set viewport 1280 720
✓ Done
$ agent-browser --session atr-docs1280-b8 set media light
✓ Done
$ agent-browser --session atr-docs1280-b8 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 set media light
✓ Done
$ agent-browser --session atr-docs1280-b8 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs1280-b8 errors --clear
$ agent-browser --session atr-docs1280-b8 console --clear
✓ Console log cleared
$ agent-browser --session atr-docs1280-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 308.90000000037253,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 172.79999999981374,
  "paint": 192
}
check Automatic load 1: 1 class change(s), last at 308.9 ms, first frame 172.8 ms, first paint 192 ms (4 ms clock step): AFTER THE FIRST PAINT
$ agent-browser --session atr-docs1280-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 157.70000000018626,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 402.8999999994412,
  "paint": 572
}
check Automatic load 2: 1 class change(s), last at 157.7 ms, first frame 402.9 ms, first paint 572 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs1280-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 148.40000000037253,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 257.09999999962747,
  "paint": 472
}
check Automatic load 3: 1 class change(s), last at 148.4 ms, first frame 257.1 ms, first paint 472 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b8 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e5]
      - menuitemradio "Light" [checked=false, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=false, ref=e8]
$ agent-browser --session atr-docs1280-b8 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check Automatic: equal
$ agent-browser --session atr-docs1280-b8 errors
$ agent-browser --session atr-docs1280-b8 console
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ AGENT_BROWSER_SESSION=atr-docs1280-b8 bash annotate-screenshot.sh '<logs>/B10-1280x720.png' '[role="menuitemradio"][aria-checked="true"]=checked option' '[role="menuitemradio"]:first-child span[id] + span[id]=rule copy'
Callouts: 1 is checked option. 2 is rule copy.
$ agent-browser --session atr-docs1280-b8 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs1280-b8 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs1280-b8 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-docs1280-b8 errors --clear
$ agent-browser --session atr-docs1280-b8 console --clear
✓ Console log cleared
$ agent-browser --session atr-docs1280-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 80.5,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 122.3999999994412,
  "paint": 296
}
check Light load 1: 1 class change(s), last at 80.5 ms, first frame 122.4 ms, first paint 296 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs1280-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 197.6000000005588,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 119.40000000037251,
  "paint": 168
}
check Light load 2: 1 class change(s), last at 197.6 ms, first frame 119.4 ms, first paint 168 ms (4 ms clock step): AFTER THE FIRST PAINT
$ agent-browser --session atr-docs1280-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 144.09999999962747,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 245.20000000018624,
  "paint": 604
}
check Light load 3: 1 class change(s), last at 144.1 ms, first frame 245.2 ms, first paint 604 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b8 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e17]
      - menuitemradio "Light" [checked=true, ref=e18]
      - menuitemradio "Dark" [checked=false, ref=e19]
      - menuitemradio "System" [checked=false, ref=e20]
$ agent-browser --session atr-docs1280-b8 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check Light: equal
$ agent-browser --session atr-docs1280-b8 errors
$ agent-browser --session atr-docs1280-b8 console
$ agent-browser --session atr-docs1280-b8 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs1280-b8 storage local set theme-choice dark
✓ Done
$ agent-browser --session atr-docs1280-b8 errors --clear
$ agent-browser --session atr-docs1280-b8 console --clear
✓ Console log cleared
$ agent-browser --session atr-docs1280-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 115.3999999994412,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 142.20000000018626,
  "paint": 332
}
check Dark load 1: 1 class change(s), last at 115.4 ms, first frame 142.2 ms, first paint 332 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs1280-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 116.79999999981374,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 162.5,
  "paint": 276
}
check Dark load 2: 1 class change(s), last at 116.8 ms, first frame 162.5 ms, first paint 276 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs1280-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 92.29999999981374,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 148.59999999962747,
  "paint": 292
}
check Dark load 3: 1 class change(s), last at 92.3 ms, first frame 148.6 ms, first paint 292 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "true",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Dark",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "dark",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b8 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e29]
      - menuitemradio "Light" [checked=false, ref=e30]
      - menuitemradio "Dark" [checked=true, ref=e31]
      - menuitemradio "System" [checked=false, ref=e32]
$ agent-browser --session atr-docs1280-b8 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check Dark: equal
$ agent-browser --session atr-docs1280-b8 errors
$ agent-browser --session atr-docs1280-b8 console
$ agent-browser --session atr-docs1280-b8 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs1280-b8 storage local set theme-choice system
✓ Done
$ agent-browser --session atr-docs1280-b8 errors --clear
$ agent-browser --session atr-docs1280-b8 console --clear
✓ Console log cleared
$ agent-browser --session atr-docs1280-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 69.6000000005588,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 164.6000000005588,
  "paint": 384
}
check System load 1: 1 class change(s), last at 69.6 ms, first frame 164.6 ms, first paint 384 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs1280-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 135.79999999981374,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 271.8999999994412,
  "paint": 464
}
check System load 2: 1 class change(s), last at 135.8 ms, first frame 271.9 ms, first paint 464 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs1280-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 121.69999999925494,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 169.8999999994412,
  "paint": 292
}
check System load 3: 1 class change(s), last at 121.7 ms, first frame 169.9 ms, first paint 292 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b8 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b8 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "false",
    "true"
  ],
  "class": "light",
  "control": "Theme: System (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "system",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b8 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e41]
      - menuitemradio "Light" [checked=false, ref=e42]
      - menuitemradio "Dark" [checked=false, ref=e43]
      - menuitemradio "System" [checked=true, ref=e44]
$ agent-browser --session atr-docs1280-b8 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check System: equal
$ agent-browser --session atr-docs1280-b8 errors
$ agent-browser --session atr-docs1280-b8 console
PASS B8 /docs 1280x720
$ agent-browser --session atr-docs1280-b8 close
✓ Browser closed
```

</details>

<details><summary>B10 /docs 1280x720 (D9): one site control, no library switch</summary>

```text
$ agent-browser --session atr-docs1280-b10 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs1280-b10 set viewport 1280 720
✓ Done
$ agent-browser --session atr-docs1280-b10 set media light
✓ Done
$ agent-browser --session atr-docs1280-b10 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b10 set media light
✓ Done
$ agent-browser --session atr-docs1280-b10 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs1280-b10 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b10 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b10 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b10 eval '[[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length, document.querySelectorAll("[data-theme-toggle]").length]'
[
  1,
  0
]
check visible controls, library switches: equal
PASS B10 /docs 1280x720
$ agent-browser --session atr-docs1280-b10 close
✓ Browser closed
```

</details>

<details><summary>B11 /docs 1280x720 (D1, D4): return from Light, hour 12, device dark, then reload</summary>

```text
$ agent-browser --session atr-docs1280-b11 open --init-script <logs>/init-12.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs1280-b11 set viewport 1280 720
✓ Done
$ agent-browser --session atr-docs1280-b11 set media light
✓ Done
$ agent-browser --session atr-docs1280-b11 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b11 set media light
✓ Done
$ agent-browser --session atr-docs1280-b11 set media dark
✓ Done
$ agent-browser --session atr-docs1280-b11 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs1280-b11 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-docs1280-b11 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b11 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b11 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b11 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b11 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b11 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b11 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b11 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e5]
      - menuitemradio "Light" [checked=true, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=false, ref=e8]
$ agent-browser --session atr-docs1280-b11 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b11 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-docs1280-b11 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b11 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b11 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b11 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b11 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b11 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-docs1280-b11 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs1280-b11 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b11 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b11 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b11 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b11 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b11 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b11 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e13]
      - menuitemradio "Light" [checked=false, ref=e14]
      - menuitemradio "Dark" [checked=false, ref=e15]
      - menuitemradio "System" [checked=false, ref=e16]
$ agent-browser --session atr-docs1280-b11 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b11 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-docs1280-b11 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs1280-b11 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs1280-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_R_qslqbt7b_"
$ agent-browser --session atr-docs1280-b11 click '[id="radix-_R_qslqbt7b_"]'
✓ Done
$ agent-browser --session atr-docs1280-b11 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs1280-b11 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs1280-b11 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs1280-b11 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs1280-b11 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e21]
      - menuitemradio "Light" [checked=false, ref=e22]
      - menuitemradio "Dark" [checked=false, ref=e23]
      - menuitemradio "System" [checked=false, ref=e24]
$ agent-browser --session atr-docs1280-b11 press Escape
✓ Done
$ agent-browser --session atr-docs1280-b11 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B11 /docs 1280x720
$ agent-browser --session atr-docs1280-b11 close
✓ Browser closed
```

</details>

<details><summary>B1 /docs 414x896 (D1, D2, D4): return from Light, hour 21, then reload (B4)</summary>

```text
$ agent-browser --session atr-docs414-b1 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs414-b1 set viewport 414 896
✓ Done
$ agent-browser --session atr-docs414-b1 set media light
✓ Done
$ agent-browser --session atr-docs414-b1 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs414-b1 set media light
✓ Done
$ agent-browser --session atr-docs414-b1 set media light
✓ Done
$ agent-browser --session atr-docs414-b1 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs414-b1 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-docs414-b1 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b1 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b1 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b1 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b1 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b1 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e5]
      - menuitemradio "Light" [checked=true, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=false, ref=e8]
$ agent-browser --session atr-docs414-b1 press Escape
✓ Done
$ agent-browser --session atr-docs414-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-docs414-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b1 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b1 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-docs414-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs414-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b1 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b1 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b1 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e13]
      - menuitemradio "Light" [checked=false, ref=e14]
      - menuitemradio "Dark" [checked=false, ref=e15]
      - menuitemradio "System" [checked=false, ref=e16]
$ agent-browser --session atr-docs414-b1 press Escape
✓ Done
$ agent-browser --session atr-docs414-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-docs414-b1 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b1 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b1 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b1 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b1 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b1 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b1 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b1 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b1 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b1 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b1 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e21]
      - menuitemradio "Light" [checked=false, ref=e22]
      - menuitemradio "Dark" [checked=false, ref=e23]
      - menuitemradio "System" [checked=false, ref=e24]
$ agent-browser --session atr-docs414-b1 press Escape
✓ Done
$ agent-browser --session atr-docs414-b1 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B1 /docs 414x896
$ agent-browser --session atr-docs414-b1 close
✓ Browser closed
```

</details>

<details><summary>B2 /docs 414x896 (D1, D2, D4, D7): return from Dark, hour 12, then reload (B4)</summary>

```text
$ agent-browser --session atr-docs414-b2 open --init-script <logs>/init-12.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs414-b2 set viewport 414 896
✓ Done
$ agent-browser --session atr-docs414-b2 set media light
✓ Done
$ agent-browser --session atr-docs414-b2 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs414-b2 set media light
✓ Done
$ agent-browser --session atr-docs414-b2 set media light
✓ Done
$ agent-browser --session atr-docs414-b2 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs414-b2 storage local set theme-choice dark
✓ Done
$ agent-browser --session atr-docs414-b2 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b2 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b2 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b2 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b2 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "true",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Dark",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "dark",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b2 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e5]
      - menuitemradio "Light" [checked=false, ref=e6]
      - menuitemradio "Dark" [checked=true, ref=e7]
      - menuitemradio "System" [checked=false, ref=e8]
$ agent-browser --session atr-docs414-b2 press Escape
✓ Done
$ agent-browser --session atr-docs414-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-docs414-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b2 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b2 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-docs414-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs414-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b2 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b2 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b2 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e13]
      - menuitemradio "Light" [checked=false, ref=e14]
      - menuitemradio "Dark" [checked=false, ref=e15]
      - menuitemradio "System" [checked=false, ref=e16]
$ agent-browser --session atr-docs414-b2 press Escape
✓ Done
$ agent-browser --session atr-docs414-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-docs414-b2 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b2 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b2 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b2 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b2 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b2 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b2 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b2 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b2 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b2 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b2 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e21]
      - menuitemradio "Light" [checked=false, ref=e22]
      - menuitemradio "Dark" [checked=false, ref=e23]
      - menuitemradio "System" [checked=false, ref=e24]
$ agent-browser --session atr-docs414-b2 press Escape
✓ Done
$ agent-browser --session atr-docs414-b2 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B2 /docs 414x896
$ agent-browser --session atr-docs414-b2 close
✓ Browser closed
```

</details>

<details><summary>B3 /docs 414x896 (D1, D2, D4): return from System, hour 21, then reload (B4)</summary>

```text
$ agent-browser --session atr-docs414-b3 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs414-b3 set viewport 414 896
✓ Done
$ agent-browser --session atr-docs414-b3 set media light
✓ Done
$ agent-browser --session atr-docs414-b3 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs414-b3 set media light
✓ Done
$ agent-browser --session atr-docs414-b3 set media light
✓ Done
$ agent-browser --session atr-docs414-b3 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs414-b3 storage local set theme-choice system
✓ Done
$ agent-browser --session atr-docs414-b3 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b3 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b3 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b3 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b3 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b3 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b3 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b3 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b3 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "false",
    "true"
  ],
  "class": "light",
  "control": "Theme: System (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "system",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b3 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e5]
      - menuitemradio "Light" [checked=false, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=true, ref=e8]
$ agent-browser --session atr-docs414-b3 press Escape
✓ Done
$ agent-browser --session atr-docs414-b3 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-docs414-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b3 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b3 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b3 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b3 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b3 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b3 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-docs414-b3 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs414-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b3 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b3 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b3 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b3 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b3 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b3 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b3 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e13]
      - menuitemradio "Light" [checked=false, ref=e14]
      - menuitemradio "Dark" [checked=false, ref=e15]
      - menuitemradio "System" [checked=false, ref=e16]
$ agent-browser --session atr-docs414-b3 press Escape
✓ Done
$ agent-browser --session atr-docs414-b3 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-docs414-b3 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b3 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b3 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b3 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b3 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b3 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b3 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b3 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b3 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b3 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b3 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e21]
      - menuitemradio "Light" [checked=false, ref=e22]
      - menuitemradio "Dark" [checked=false, ref=e23]
      - menuitemradio "System" [checked=false, ref=e24]
$ agent-browser --session atr-docs414-b3 press Escape
✓ Done
$ agent-browser --session atr-docs414-b3 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B3 /docs 414x896
$ agent-browser --session atr-docs414-b3 close
✓ Browser closed
```

</details>

<details><summary>B5 /docs 414x896 (D2): return with legacy keys</summary>

```text
$ agent-browser --session atr-docs414-b5 open --init-script <logs>/init-12.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs414-b5 set viewport 414 896
✓ Done
$ agent-browser --session atr-docs414-b5 set media light
✓ Done
$ agent-browser --session atr-docs414-b5 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs414-b5 set media light
✓ Done
$ agent-browser --session atr-docs414-b5 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs414-b5 storage local set theme dark
✓ Done
$ agent-browser --session atr-docs414-b5 storage local set theme-auto light
✓ Done
$ agent-browser --session atr-docs414-b5 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b5 eval '(()=>{try{return localStorage.getItem("theme-choice")}catch(e){return "blocked"}})()'
"dark"
check key before the selection: equal
$ agent-browser --session atr-docs414-b5 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b5 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b5 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b5 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b5 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b5 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b5 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b5 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b5 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b5 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-docs414-b5 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs414-b5 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b5 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b5 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b5 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b5 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b5 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b5 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b5 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b5 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b5 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b5 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Automatic (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b5 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e5]
      - menuitemradio "Light" [checked=false, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=false, ref=e8]
$ agent-browser --session atr-docs414-b5 press Escape
✓ Done
$ agent-browser --session atr-docs414-b5 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the reload: equal
PASS B5 /docs 414x896
$ agent-browser --session atr-docs414-b5 close
✓ Browser closed
```

</details>

<details><summary>B6 /docs 414x896 (D3): second tab</summary>

```text
$ agent-browser --session atr-docs414-b6 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs414-b6 set viewport 414 896
✓ Done
$ agent-browser --session atr-docs414-b6 set media light
✓ Done
$ agent-browser --session atr-docs414-b6 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs414-b6 set media light
✓ Done
$ agent-browser --session atr-docs414-b6 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs414-b6 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-docs414-b6 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b6 tab new --label two http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs414-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b6 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b6 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b6 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b6 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b6 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b6 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b6 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b6 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b6 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e5]
      - menuitemradio "Light" [checked=true, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=false, ref=e8]
$ agent-browser --session atr-docs414-b6 press Escape
✓ Done
$ agent-browser --session atr-docs414-b6 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check tab 2 before: equal
$ agent-browser --session atr-docs414-b6 tab t1
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs414-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b6 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b6 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b6 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b6 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b6 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b6 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b6 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b6 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-docs414-b6 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs414-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b6 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b6 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b6 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b6 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b6 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b6 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b6 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e17]
      - menuitemradio "Light" [checked=false, ref=e18]
      - menuitemradio "Dark" [checked=false, ref=e19]
      - menuitemradio "System" [checked=false, ref=e20]
$ agent-browser --session atr-docs414-b6 press Escape
✓ Done
$ agent-browser --session atr-docs414-b6 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check tab 1 after: equal
$ agent-browser --session atr-docs414-b6 tab two
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs414-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b6 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b6 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b6 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b6 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b6 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b6 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b6 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b6 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e25]
      - menuitemradio "Light" [checked=false, ref=e26]
      - menuitemradio "Dark" [checked=false, ref=e27]
      - menuitemradio "System" [checked=false, ref=e28]
$ agent-browser --session atr-docs414-b6 press Escape
✓ Done
$ agent-browser --session atr-docs414-b6 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check tab 2 after: equal
$ agent-browser --session atr-docs414-b6 tab close two
✓ Tab [t2] closed
$ agent-browser --session atr-docs414-b6 tab t1
✓ Introduction | Mifune
  http://localhost:3000/docs
PASS B6 /docs 414x896
$ agent-browser --session atr-docs414-b6 close
✓ Browser closed
```

</details>

<details><summary>B7 /docs 414x896 (D4, D5): keyboard only</summary>

```text
$ agent-browser --session atr-docs414-b7 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs414-b7 set viewport 414 896
✓ Done
$ agent-browser --session atr-docs414-b7 set media light
✓ Done
$ agent-browser --session atr-docs414-b7 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs414-b7 set media light
✓ Done
$ agent-browser --session atr-docs414-b7 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs414-b7 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b7 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b7 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b7 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b7 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b7 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b7 eval 'document.activeElement===document.querySelector('[id="radix-_r_9_"]')'
false
$ agent-browser --session atr-docs414-b7 press Tab
✓ Done
$ agent-browser --session atr-docs414-b7 eval 'document.activeElement===document.querySelector('[id="radix-_r_9_"]')'
true
$ agent-browser --session atr-docs414-b7 press Enter
✓ Done
$ agent-browser --session atr-docs414-b7 eval 'document.activeElement.closest('[role="menu"]')!==null'
true
$ agent-browser --session atr-docs414-b7 press Home
✓ Done
$ agent-browser --session atr-docs414-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()==="Automatic"'
true
$ agent-browser --session atr-docs414-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()'
"Automatic"
$ agent-browser --session atr-docs414-b7 press ArrowDown
✓ Done
$ agent-browser --session atr-docs414-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()!=="Automatic"'
true
$ agent-browser --session atr-docs414-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()'
"Light"
$ agent-browser --session atr-docs414-b7 press ArrowDown
✓ Done
$ agent-browser --session atr-docs414-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()!=="Light"'
true
$ agent-browser --session atr-docs414-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()'
"Dark"
$ agent-browser --session atr-docs414-b7 press ArrowDown
✓ Done
$ agent-browser --session atr-docs414-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()!=="Dark"'
true
$ agent-browser --session atr-docs414-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()'
"System"
check focus order: equal
$ agent-browser --session atr-docs414-b7 press Enter
✓ Done
$ agent-browser --session atr-docs414-b7 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs414-b7 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b7 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b7 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b7 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b7 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b7 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b7 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b7 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "false",
    "true"
  ],
  "class": "light",
  "control": "Theme: System (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "system",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b7 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e5]
      - menuitemradio "Light" [checked=false, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=true, ref=e8]
$ agent-browser --session atr-docs414-b7 press Escape
✓ Done
$ agent-browser --session atr-docs414-b7 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after Enter on System: equal
$ agent-browser --session atr-docs414-b7 eval 'document.activeElement===document.querySelector('[id="radix-_r_9_"]')'
true
$ agent-browser --session atr-docs414-b7 press Enter
✓ Done
$ agent-browser --session atr-docs414-b7 eval 'document.activeElement.closest('[role="menu"]')!==null'
true
$ agent-browser --session atr-docs414-b7 press Home
✓ Done
$ agent-browser --session atr-docs414-b7 eval '(()=>{const e=document.activeElement,l=document.getElementById(e.getAttribute("aria-labelledby")||"");return e.getAttribute("role")==="menuitemradio"?(l?l.textContent:e.textContent.trim()):null})()==="Automatic"'
true
$ agent-browser --session atr-docs414-b7 press Enter
✓ Done
$ agent-browser --session atr-docs414-b7 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs414-b7 eval 'document.activeElement===document.querySelector('[id="radix-_r_9_"]')'
true
$ agent-browser --session atr-docs414-b7 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b7 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b7 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b7 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b7 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b7 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b7 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b7 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b7 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e13]
      - menuitemradio "Light" [checked=false, ref=e14]
      - menuitemradio "Dark" [checked=false, ref=e15]
      - menuitemradio "System" [checked=false, ref=e16]
$ agent-browser --session atr-docs414-b7 press Escape
✓ Done
$ agent-browser --session atr-docs414-b7 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after Enter on Automatic: equal
PASS B7 /docs 414x896
$ agent-browser --session atr-docs414-b7 close
✓ Browser closed
```

</details>

<details><summary>B8 /docs 414x896 (D4, D6, D7): load in each mode: no flash, no hydration error</summary>

```text
$ agent-browser --session atr-docs414-b8 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs414-b8 set viewport 414 896
✓ Done
$ agent-browser --session atr-docs414-b8 set media light
✓ Done
$ agent-browser --session atr-docs414-b8 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 set media light
✓ Done
$ agent-browser --session atr-docs414-b8 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs414-b8 errors --clear
$ agent-browser --session atr-docs414-b8 console --clear
✓ Console log cleared
$ agent-browser --session atr-docs414-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b8 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b8 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 93.09999999962749,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 132.59999999962747,
  "paint": 140
}
check Automatic load 1: 1 class change(s), last at 93.1 ms, first frame 132.6 ms, first paint 140 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs414-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b8 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b8 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 187.20000000018624,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 290,
  "paint": 528
}
check Automatic load 2: 1 class change(s), last at 187.2 ms, first frame 290.0 ms, first paint 528 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs414-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b8 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b8 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 108.8999999994412,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 206.29999999981376,
  "paint": 564
}
check Automatic load 3: 1 class change(s), last at 108.9 ms, first frame 206.3 ms, first paint 564 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b8 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b8 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e5]
      - menuitemradio "Light" [checked=false, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=false, ref=e8]
$ agent-browser --session atr-docs414-b8 press Escape
✓ Done
$ agent-browser --session atr-docs414-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check Automatic: equal
$ agent-browser --session atr-docs414-b8 errors
$ agent-browser --session atr-docs414-b8 console
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ AGENT_BROWSER_SESSION=atr-docs414-b8 bash annotate-screenshot.sh '<logs>/B10-414x896.png' '[role="menuitemradio"][aria-checked="true"]=checked option' '[role="menuitemradio"]:first-child span[id] + span[id]=rule copy'
Callouts: 1 is checked option. 2 is rule copy.
$ agent-browser --session atr-docs414-b8 press Escape
✓ Done
$ agent-browser --session atr-docs414-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs414-b8 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs414-b8 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-docs414-b8 errors --clear
$ agent-browser --session atr-docs414-b8 console --clear
✓ Console log cleared
$ agent-browser --session atr-docs414-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b8 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b8 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 162.5,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 374.3999999994412,
  "paint": 612
}
check Light load 1: 1 class change(s), last at 162.5 ms, first frame 374.4 ms, first paint 612 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs414-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b8 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b8 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 135.59999999962747,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 357.09999999962747,
  "paint": 644
}
check Light load 2: 1 class change(s), last at 135.6 ms, first frame 357.1 ms, first paint 644 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs414-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b8 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b8 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 156.8999999994412,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 258.09999999962747,
  "paint": 556
}
check Light load 3: 1 class change(s), last at 156.9 ms, first frame 258.1 ms, first paint 556 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b8 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b8 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e17]
      - menuitemradio "Light" [checked=true, ref=e18]
      - menuitemradio "Dark" [checked=false, ref=e19]
      - menuitemradio "System" [checked=false, ref=e20]
$ agent-browser --session atr-docs414-b8 press Escape
✓ Done
$ agent-browser --session atr-docs414-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check Light: equal
$ agent-browser --session atr-docs414-b8 errors
$ agent-browser --session atr-docs414-b8 console
$ agent-browser --session atr-docs414-b8 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs414-b8 storage local set theme-choice dark
✓ Done
$ agent-browser --session atr-docs414-b8 errors --clear
$ agent-browser --session atr-docs414-b8 console --clear
✓ Console log cleared
$ agent-browser --session atr-docs414-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b8 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b8 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 106.29999999981374,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 151.29999999981374,
  "paint": 316
}
check Dark load 1: 1 class change(s), last at 106.3 ms, first frame 151.3 ms, first paint 316 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs414-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b8 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b8 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 110.79999999981374,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 129.59999999962747,
  "paint": 152
}
check Dark load 2: 1 class change(s), last at 110.8 ms, first frame 129.6 ms, first paint 152 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs414-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b8 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b8 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 89,
      "value": "__variable_1f41d9 __variable_c219ed dark"
    }
  ],
  "firstFrame": 157.09999999962747,
  "paint": 344
}
check Dark load 3: 1 class change(s), last at 89.0 ms, first frame 157.1 ms, first paint 344 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b8 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "true",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Dark",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "dark",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b8 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e29]
      - menuitemradio "Light" [checked=false, ref=e30]
      - menuitemradio "Dark" [checked=true, ref=e31]
      - menuitemradio "System" [checked=false, ref=e32]
$ agent-browser --session atr-docs414-b8 press Escape
✓ Done
$ agent-browser --session atr-docs414-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check Dark: equal
$ agent-browser --session atr-docs414-b8 errors
$ agent-browser --session atr-docs414-b8 console
$ agent-browser --session atr-docs414-b8 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs414-b8 storage local set theme-choice system
✓ Done
$ agent-browser --session atr-docs414-b8 errors --clear
$ agent-browser --session atr-docs414-b8 console --clear
✓ Console log cleared
$ agent-browser --session atr-docs414-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b8 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b8 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 135.09999999962747,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 214.5,
  "paint": 480
}
check System load 1: 1 class change(s), last at 135.1 ms, first frame 214.5 ms, first paint 480 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs414-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b8 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b8 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 103.79999999981374,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 195.5,
  "paint": 344
}
check System load 2: 1 class change(s), last at 103.8 ms, first frame 195.5 ms, first paint 344 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs414-b8 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b8 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b8 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 eval '({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})'
{
  "changes": [
    {
      "time": 126.59999999962749,
      "value": "__variable_1f41d9 __variable_c219ed light"
    }
  ],
  "firstFrame": 137.8999999994412,
  "paint": 408
}
check System load 3: 1 class change(s), last at 126.6 ms, first frame 137.9 ms, first paint 408 ms (4 ms clock step): before the first paint
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b8 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b8 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b8 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b8 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b8 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b8 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b8 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "false",
    "false",
    "true"
  ],
  "class": "light",
  "control": "Theme: System (currently light)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "system",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b8 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e41]
      - menuitemradio "Light" [checked=false, ref=e42]
      - menuitemradio "Dark" [checked=false, ref=e43]
      - menuitemradio "System" [checked=true, ref=e44]
$ agent-browser --session atr-docs414-b8 press Escape
✓ Done
$ agent-browser --session atr-docs414-b8 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check System: equal
$ agent-browser --session atr-docs414-b8 errors
$ agent-browser --session atr-docs414-b8 console
PASS B8 /docs 414x896
$ agent-browser --session atr-docs414-b8 close
✓ Browser closed
```

</details>

<details><summary>B10 /docs 414x896 (D9): one site control, no library switch</summary>

```text
$ agent-browser --session atr-docs414-b10 open --init-script <logs>/init-21.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs414-b10 set viewport 414 896
✓ Done
$ agent-browser --session atr-docs414-b10 set media light
✓ Done
$ agent-browser --session atr-docs414-b10 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs414-b10 set media light
✓ Done
$ agent-browser --session atr-docs414-b10 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs414-b10 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b10 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b10 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b10 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b10 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b10 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b10 eval '[[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length, document.querySelectorAll("[data-theme-toggle]").length]'
[
  1,
  0
]
check visible controls, library switches: equal
PASS B10 /docs 414x896
$ agent-browser --session atr-docs414-b10 close
✓ Browser closed
```

</details>

<details><summary>B11 /docs 414x896 (D1, D4): return from Light, hour 12, device dark, then reload</summary>

```text
$ agent-browser --session atr-docs414-b11 open --init-script <logs>/init-12.js about:blank
✓ 
  about:blank
$ agent-browser --session atr-docs414-b11 set viewport 414 896
✓ Done
$ agent-browser --session atr-docs414-b11 set media light
✓ Done
$ agent-browser --session atr-docs414-b11 open http://localhost:3000/docs
✓ Introduction | Mifune
  http://localhost:3000/docs
$ agent-browser --session atr-docs414-b11 set media light
✓ Done
$ agent-browser --session atr-docs414-b11 set media dark
✓ Done
$ agent-browser --session atr-docs414-b11 eval '["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k))'
null
$ agent-browser --session atr-docs414-b11 storage local set theme-choice light
✓ Done
$ agent-browser --session atr-docs414-b11 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b11 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b11 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b11 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b11 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b11 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b11 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b11 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b11 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "false",
    "true",
    "false",
    "false"
  ],
  "class": "light",
  "control": "Theme: Light",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": "light",
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b11 snapshot
      - menuitemradio "Automatic" [checked=false, ref=e5]
      - menuitemradio "Light" [checked=true, ref=e6]
      - menuitemradio "Dark" [checked=false, ref=e7]
      - menuitemradio "System" [checked=false, ref=e8]
$ agent-browser --session atr-docs414-b11 press Escape
✓ Done
$ agent-browser --session atr-docs414-b11 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check before the return: equal
$ agent-browser --session atr-docs414-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b11 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b11 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b11 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b11 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b11 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b11 click '[role="menuitemradio"]:nth-child(1)'
✓ Done
$ agent-browser --session atr-docs414-b11 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
$ agent-browser --session atr-docs414-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
1
$ agent-browser --session atr-docs414-b11 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b11 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b11 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b11 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b11 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b11 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b11 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e13]
      - menuitemradio "Light" [checked=false, ref=e14]
      - menuitemradio "Dark" [checked=false, ref=e15]
      - menuitemradio "System" [checked=false, ref=e16]
$ agent-browser --session atr-docs414-b11 press Escape
✓ Done
$ agent-browser --session atr-docs414-b11 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check after the return: equal
$ agent-browser --session atr-docs414-b11 reload
http://localhost:3000/docs
$ agent-browser --session atr-docs414-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0).length'
0
$ agent-browser --session atr-docs414-b11 eval '(()=>{const b=document.querySelector('button[aria-label="Open Sidebar"]');return !!b&&Object.keys(b).some((k)=>k.startsWith("__reactProps$"))})()'
true
$ agent-browser --session atr-docs414-b11 click 'button[aria-label="Open Sidebar"]'
✓ Done
$ agent-browser --session atr-docs414-b11 eval '(()=>{const t=[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0);return t.length===1&&/^Theme: /.test(t[0].textContent.trim())&&t[0].getBoundingClientRect().right<=innerWidth})()'
true
$ agent-browser --session atr-docs414-b11 eval '[...document.querySelectorAll('button[aria-haspopup="menu"]')].filter((b)=>/^(Theme: |Toggle theme$)/.test(b.textContent.trim())&&b.checkVisibility({visibilityProperty:true,opacityProperty:true})&&b.getBoundingClientRect().width>0)[0].id'
"radix-_r_9_"
$ agent-browser --session atr-docs414-b11 click '[id="radix-_r_9_"]'
✓ Done
$ agent-browser --session atr-docs414-b11 eval 'document.querySelectorAll('[role="menuitemradio"]').length===4'
true
$ agent-browser --session atr-docs414-b11 eval 'window.__menuBox=""'
""
$ agent-browser --session atr-docs414-b11 eval '(()=>{const m=document.querySelector('[role="menu"]');const r=m.getBoundingClientRect();const box=[r.x,r.y,r.width,r.height].join();const still=box===window.__menuBox&&m.getAnimations({subtree:true}).every((a)=>a.playState==="finished")&&m.parentElement.style.transform!=="translate(0px, -200%)"&&!m.parentElement.style.transform.includes("-200%");window.__menuBox=box;return still})()'
true
$ agent-browser --session atr-docs414-b11 eval '(()=>{const byId=(o,a)=>{const e=document.getElementById(o.getAttribute(a)||"");return e?e.textContent:null};const items=[...document.querySelectorAll('[role="menuitemradio"]')];const copy=document.getElementById(items[0].getAttribute("aria-describedby")||"");const r=copy?copy.getBoundingClientRect():null;const l=document.getElementById(items[0].getAttribute("aria-labelledby")||"");let k;try{k=localStorage.getItem("theme-choice")}catch(e){k="blocked"}return {key:k,class:["light","dark"].filter((c)=>document.documentElement.classList.contains(c)).join("+"),control:[...document.querySelectorAll('button[aria-haspopup="menu"][data-state="open"]')].map((b)=>b.textContent.trim()).join("|"),order:items.map((o)=>byId(o,"aria-labelledby")??o.textContent.trim()),checked:items.map((o)=>o.getAttribute("aria-checked")),label:byId(items[0],"aria-labelledby"),copy:byId(items[0],"aria-describedby"),copyVisible:!!r&&copy.checkVisibility({visibilityProperty:true,opacityProperty:true})&&r.width>0&&r.left>=0&&r.top>=l.getBoundingClientRect().bottom-1&&r.right<=innerWidth&&r.bottom<=innerHeight}})()'
{
  "checked": [
    "true",
    "false",
    "false",
    "false"
  ],
  "class": "dark",
  "control": "Theme: Automatic (currently dark)",
  "copy": "The site picks the theme. Dark from 18:00 to 07:00 your time, and at any time if your device is set to dark. Otherwise light.",
  "copyVisible": true,
  "key": null,
  "label": "Automatic",
  "order": [
    "Automatic",
    "Light",
    "Dark",
    "System"
  ]
}
$ agent-browser --session atr-docs414-b11 snapshot
      - menuitemradio "Automatic" [checked=true, ref=e21]
      - menuitemradio "Light" [checked=false, ref=e22]
      - menuitemradio "Dark" [checked=false, ref=e23]
      - menuitemradio "System" [checked=false, ref=e24]
$ agent-browser --session atr-docs414-b11 press Escape
✓ Done
$ agent-browser --session atr-docs414-b11 eval 'document.querySelectorAll('[role="menu"]').length===0'
true
check B4 after the reload: equal
PASS B11 /docs 414x896
$ agent-browser --session atr-docs414-b11 close
✓ Browser closed
```

</details>
