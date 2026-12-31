# PRD: Fix free-tier setup to use explicit free provisioning

Status: DRAFT

Issue: [mifunedev/website #200](https://github.com/mifunedev/website/issues/200)

## User Stories

### US-001: Resolve free provisioning steps

**Description:** As a visitor, I want a free recipe that selects Free billing so that the two computers do not consume paid credit.

**Acceptance Criteria:**

- [ ] Add a regression test that fails against the current default free recipe. Detect both ordinary node create commands.
- [ ] For every selection with `fitsFreeTier: true`, display creation steps in the Console. Emit no `agro node create` or `agro node fork` command.
- [ ] Select Personal and Billing: Free for each computer. Show the name, selected size, role, and tools from the resolved computer.
- [ ] Require an approved access review and available free allowance. If Free is unavailable, tell the operator to stop.
- [ ] After both computers report Running, pair the existing Hand from the Brain page with `Pair Existing Hand` before the agent connects.
- [ ] Keep the existing harness setup, private app, and pause steps. The operator creates the private app on port `3000` for the sysmonitor recipe.
- [ ] For each paid selection, retain the paid status and existing CLI commands. Returning to a free selection removes paid-default creation commands.
- [ ] Verify in browser using agent-browser skill

### US-002: Make the copyable Brain prompt free-only

**Description:** As an operator, I want the Brain to use my existing free Hand so that the agent does not provision a billable computer.

**Acceptance Criteria:**

- [ ] For each free selection, the prompt asks the operator to create and pair the selected Free computers in the Console.
- [ ] The agent waits until the operator confirms the existing Hand has Free billing and the Brain grant works.
- [ ] The prompt prohibits automatic computer creation, forking, paid resume, and paid conversion. If a free computer is unavailable, the agent reports the blocker.
- [ ] Keep the default sysmonitor task, port `3000`, and operator-created private app address. Never ask the operator for credentials.
- [ ] The selected size and tool labels in the prompt match the resolved Console steps. The prompt for the full setup still requires approval before paid actions.
- [ ] Update `FREE_COMMANDS`, `FREE_PROMPT`, and the selection drift tests. Test the existing valid selection matrix, including transitions between free and paid.
- [ ] The copied prompt matches the visible prompt. No stale free or paid instruction remains after a selection change.
- [ ] Verify in browser using agent-browser skill

### US-003: Capture final customer-path evidence

**Description:** As the operator, I want reproducible evidence of the free and paid recipes so that I can approve the change without a paid test.

**Acceptance Criteria:**

- [ ] Run `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`. Each exits with code 0.
- [ ] Run `npm run check:docs-drift`, `npm run check:ste`, and `npm run check:pricing-drift`. Each exits with code 0.
- [ ] Before the local browser check, check the dev server port. If the port is in use, report the conflict without stopping the existing process.
- [ ] Use agent-browser to open the local homepage on desktop and mobile. Capture the default free steps, copied prompt, full setup, and return to free.
- [ ] Record the checks in `evidence/manual-review.md`. Include annotated screenshots of both tabs. Record failures and unexecuted checks.
- [ ] Use a read-only or mocked account fixture to show that the free recipe does not request paid creation for a funded or ineligible account.
- [ ] Do not provision a computer without separate operator approval. No live funded-account creation is part of this task.
- [ ] If the operator later approves a disposable no-card QA account, first check eligibility and capacity read-only. Stop if the check fails.
- [ ] For that approved check, confirm both computers show Free, the paired Hand responds, and the private app reaches Ready. Record free-hour usage during concurrent operation.
- [ ] Clean up only resources created for that approved check. Do not delete or pause existing computers.
- [ ] An independent reviewer checks the final scope and evidence. The operator decides whether to merge.
- [ ] Verify in browser using agent-browser skill

## Summary

The homepage offers a two-computer free recipe for the sysmonitor demo. The visitor selects an n4 Brain and an n4 Hand-A by default.

Source: website `master` at `ffbf1dc6ee65f5de35e1ad2095fc1fe6cd1b88e5`, retrieved December 31, 2026 UTC. [PR #199](https://github.com/mifunedev/website/pull/199) merged the setup. The public homepage returned both ordinary create commands.

`fitsFreeTier` in `selection.ts` checks the provider, size, and count. It does not choose a billing mode. `resolveSetup` passes the selected computers to the same command builder for both paths.

[AGRO v0.58.0](https://github.com/mifunedev/agro/blob/v0.58.0/.agro/cli/src/lib/console-api.ts#L323-L347) sends the create request before the free retry. An eligible paid account can create a paid computer. [Console admission](https://github.com/mifunedev/agro-console/blob/68b72583b753e61fdb33816eaf5cce1fc8826bc4/apps/web/server/services/nodes.service.ts#L690-L733) selects free admission only with `freeTier: true`.

Choose the explicit Console route for free-sized selections. The operator selects Free for both computers before starting the agent. Use [the free-node guide](https://mifune.dev/docs/console/getting-started#create-your-first-free-node) and [Brain-to-Hand SSH](https://mifune.dev/docs/console/connect#brain-to-hand-ssh).

The size check is not an eligibility check. Free usage requires an approved access review in Personal. The two computers share a one-time 12 running hours. Model usage remains separate.

Do not test paid creation to prove this defect. No account or provisioning operation ran in the scope review. No actual charge was observed.

## Key Integration Points

| File | Function(s) / Symbol(s) | Role |
|---|---|---|
| `src/lib/architecture-patterns/selection.ts` | `fitsFreeTier`, `resolveSetup` | Selects the free or paid recipe from the same computers. |
| `src/lib/architecture-patterns/pattern.ts` | `SetupStepTemplate`, `commandText`, `placeLabel` | Resolves steps and command text. Keep CLI creation on the paid path. |
| `src/lib/architecture-patterns/brain-and-hands.ts` | `brainAndHands.setup`, `PROMPT`, `STARTER_APP` | Holds the two sets of instructions and the app task. |
| `src/lib/architecture-patterns/validate.ts` | Setup checks | Check references for Console steps as well as CLI steps. |
| `src/components/architecture-pattern/SetupBuilder.tsx` | `SetupBuilder` | Displays selection, status, and resolved tabs. |
| `src/components/architecture-pattern/SetupSteps.tsx` | `SetupSteps` | Displays the actor and steps. |
| `src/components/architecture-pattern/SetupTabs.tsx` | `SetupTabs` | Displays the prompt and copies its text. |

## Interface Integration Points

| Surface | Change Type | Description |
|---|---|---|
| Homepage Free tier selection | Change | Show explicit Free creation steps for each computer. |
| Console | Existing | Create with Free billing in Personal. Pair the existing Hand from the Brain. |
| Prompt your Brain | Change | Use the paired Hand. Stop before paid provisioning or conversion. |
| CLI commands | Change | Show Console creation steps for a free selection. Keep non-provisioning commands. |
| Full setup selection | Existing | Keep the paid recipe and its approval boundary. |
| Private app | Existing | Operator creates the app on Hand-A after port 3000 answers. |

## Storage

N/A. The website resolves the selection in memory. No account record, billing record, API, or schema changes.

## Architectural Decisions

Use the resolved selection as one source of truth for both tabs. Do not infer account eligibility from the selected size.

Use explicit Console steps because the checked CLI issues a paid-default request. Do not add an unverified flag to the website.

Keep the selected role, size, and tools in the step data. Preserve the pairing and private app path. Do not grant a broader SSH key to bypass pairing.

For a free selection, the operator controls provisioning. If Free is unavailable, stop. The agent does not change billing settings.

A funded fixture tests the presentation and instruction boundary without a live create. An approved live free account can test the complete journey later.

## Test Plan (TDD)

| Test File | Case(s) | Validates |
|---|---|---|
| `src/lib/architecture-patterns/brain-and-hands.test.ts` | Red test for the two ordinary create commands; free selection matrix; typed Console steps; paid path snapshots | No paid-default creation in the free recipe. |
| `src/lib/architecture-patterns/brain-and-hands.test.ts` | Exact free prompt; free and paid transitions; role, size, and tool drift; omitted Hand references | No contradictory provisioning instructions. |
| `src/lib/architecture-patterns/brain-and-hands.test.ts` | Existing distributed fixture and full setup commands | No regression in other providers or the paid recipe. |
| `.agro/tasks/free-tier-setup/evidence/manual-review.md` | Desktop and mobile browser journey; copied prompt; fixture for unavailable Free | Visible instructions match the resolved recipe. |

Run the existing test suite and browser checks after implementation. The scope review read source only. All acceptance checks are pending.

## Design Principles

Keep the free and paid paths explicit. Keep the same selection model. Do not add a second setup section.

Use operator approval for paid actions. Keep credentials out of the prompt, test data, and evidence.

Preserve the existing accessibility, responsive layout, and private app behavior. Fail closed when free creation is not available.

## Out of Scope

CLI changes, Console billing changes, registration or payment changes, sales copy outside the setup panel, existing computer changes, and rollout.

Do not change the paused-node cap in this task. The effective production setting requires its own source check.

## Open Questions

No required decision remains for the website-only scope. A live free-account smoke test requires separate approval and an eligible disposable account.

## Acceptance Criteria

- [ ] Every free-sized selection displays explicit Free creation and pairing instructions.
- [ ] No free selection exposes a paid-default create or fork instruction in either tab.
- [ ] The default free recipe retains the private sysmonitor outcome.
- [ ] The full recipe retains its existing commands and paid approval boundary.
- [ ] All required tests and local browser checks pass.
- [ ] An independent review records the result. The operator reviews the draft before implementation or merge.

## Lessons
