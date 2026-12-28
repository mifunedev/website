---
title: "Billing"
---

# Billing

The [Mifune Console](/docs) bills paid usage from a prepaid pay-as-you-go (PAYG) wallet. Persistent `n4` and `n8` nodes in the `US-EAST-VA-1` pilot can also use flat UTC-month Always On reservations. Settled PAYG wallet funds pay for each reservation. Compute bills by the second while a node status is **Running**, with a 60-second minimum per run. Running storage for the included disk bills for each started clock hour. For the rates of each node spec, read [Nodes](/docs/console/nodes#node-specs) or [mifune.dev/pricing](https://mifune.dev/pricing).

AI usage is not included. Your AI provider bills you directly.

A free node needs no card. For the free tier, read [Free tier](/docs/console/free-tier).

## PAYG wallet

You fund a context with prepaid pay-as-you-go (PAYG) wallet packs. PAYG is the paid path for solo developers, small teams, agencies, and organizations.

- **Packs**: $10, $25, $50, $75, $100, $250, or $500, with no monthly commitment. If your account has access to the Console, the minimum is $10. To skip the access review, the minimum is $25. For the two ways in, read [Get access](/docs/console/getting-started#get-access).
- **Shared wallet**: an organization shares one wallet across its members and its brains.
- **No expiry**: usage drains the wallet funds of the context. Wallet funds never expire.
- **Included**: 3 free paused days per node each UTC calendar month, and manual snapshots.
- **Auto top-up**: an `admin` can set an amount that the Console adds when the balance falls below a threshold.

### Running charges

- **Per-second compute**: the Console bills compute by the second while a node status is **Running**, with a 60-second minimum per run.
- **Running storage**: the included disk bills for each started clock hour while the node status is **Running**. The included disk is 20 GB on `n2` and 25 GB on `n4` and larger. A run across two clock hours pays storage for both clock hours.
- **Extra disk**: each GB above the included disk costs $0.14 per GB-month. The Console adds it to running storage for each started hour.
- **Disposable hand**: a disposable hand has no data volume. It pays a boot storage fee of $0.003 for each started hour instead of running storage.

The all-in hourly rate of a spec is compute plus running storage. The all-in rate is an estimate for continuous use. The ledger rounds each charge to the nearest millionth of a dollar.

For example, a 10-minute `n8` run inside one clock hour bills 600 s ÷ 3,600 s × $0.0684/hr = $0.0114 compute. Storage for the started hour adds $0.0070. The run costs $0.0184 in total.

An `n8` node that runs without a stop costs $55.04 for 730 hours. A 31-day month has 744 hours. For a 31-day month, the `n8` node costs $56.00 because of the monthly ceiling.

### Monthly ceiling

A persistent `n8` node (4 vCPU, 8 GB) bills $0.0754/hr on PAYG. The $56 per UTC month ceiling applies only to PAYG running charges on a persistent `n8` node. The ceiling does not combine with Always On reservations. Running charges are compute plus the included 25 GB disk. Each node has its own ceiling, and the ceiling resets at 00:00 UTC on the first day of each month. Extra disk ($0.14 per GB-month) and paused storage ($0.14 per GB-month warm, $0.05 per GB-month cold) bill separately. A disposable hand and the other specs have no ceiling.

### Paused storage

A paused node incurs no compute charge and no running storage charge. Each paid node gets 3 free paused days each UTC calendar month. The Console adds up the paused time of all the pauses of the node in the month. After the free paused days, the whole disk of the node bills at $0.14 per GB-month (warm storage). For an `n4` node with the included 25 GB disk, warm storage costs $3.50 a month. After a delay, the Console can move the paused disk to cold storage at $0.05 per GB-month. The default delay is 24 hours. The free paused days cover warm and cold storage together.

## Always On reservations

Always On reservations give an eligible persistent node flat UTC-month billing with idle auto-pause off. The `US-EAST-VA-1` pilot supports two persistent specs:

- **Persistent `n4`**: $25 per UTC month for compute and the included 25 GB disk.
- **Persistent `n8`**: $39 per UTC month for compute and the included 25 GB disk.

Extra disk above 25 GB bills separately at $0.14 per GB-month. Disposable hands and other node specs cannot reserve Always On.

### Proration and renewal

The first term covers the time from the reservation start to the end of the UTC calendar month. The Console calculates the first-term charge with `monthly * remainingUtcSec / totalMonthSec`, rounded once half-up to cents. Each reservation renews on the 1st of each month at 00:00 UTC.

Month-end protection blocks a new reservation in three cases:

- The prorated charge rounds to $0.
- Provider timing is uncertain.
- Too little time remains to opt out of the next renewal.

An approval for a partial month never turns into a full-month purchase.

### Switching a PAYG node in place

Switching an eligible PAYG node to Always On costs a $0 switch fee. The switch keeps the VM, disk, SSH keys, and app URL in place.

The Console applies one billing cutoff `T` to the switch. PAYG metering ends immediately before `T`, and the reservation starts at `T`. The Console splits the final meter interval at `T` with zero overlap and turns off idle auto-pause.

### Wallet funding and safeguards

Always On terms draw only from settled PAYG wallet funds. Pending payments cannot fund a term. Adding wallet credit alone never buys a reservation.

If your settled balance is short, an exact-shortfall top-up keeps the locked quote. Each reservation confirm uses an idempotency key. The Console allows only one open transition per node to prevent duplicate debits.

### Renewal reminders

The Console sends renewal reminders 7 days, 3 days, and 24 hours before the 1st of each month at 00:00 UTC. Organization admins and verified billing managers get these reminders.

### Opt-out and unfunded expiry

If you opt out of renewal or lack settled funds at renewal, the Console honors the paid term and stops the next provider charge. After the term ends, the Console keeps a recoverable copy with a disclosed restore cost and deletion date.

Expired reservations do not fall back to hourly PAYG billing. Returning to hourly billing requires migration. Always On turns off idle auto-pause and adds no uptime SLA.

## Billing for each context

Each context has its own billing. The wallet balance, the card, and the usage of a context cover only that context. Your personal space has its own billing. Each organization has its own billing.

To open the billing of a context, do these steps:

1. In the context switcher, select the context.
2. Open the user menu. The user menu shows your GitHub login.
3. Select **Billing**. The **Billing** page opens.

   ![The Billing page of Example Co shows the Billing current badge, the Payment method card, and the Invoices and history card.](/docs/console/billing-3.png)
   Callouts: 1 is the **Billing current** badge. 2 is the **Update card** button. 3 is the **Open Billing Portal** button.

The status badge at the top of the **Billing** page shows **Billing current**. A context that Mifune does not charge shows **Billing exempt**.

The **Credit** card shows the **Total available balance** and the **Pay-As-You-Go wallet**.

## Who can manage billing

You must have the `admin` role in the context to manage billing. In your personal space, you have the `admin` role.

An `admin` can do these actions:

- Buy a prepaid PAYG wallet pack ($10, $25, $50, $75, $100, $250, or $500).
- Set auto top-up.
- Manage Always On reservations and in-place switches.
- Add or update the card.
- Open the billing portal.
- Read the usage and spend of the context.
- Add a billing manager.
- Remove a billing manager.

A member with the `viewer` role or the `operator` role can open the **Billing** page. The page shows the billing status. The page does not show the billing buttons. The **Payment method** card shows "Ask an admin of" and the name of the context.

To manage billing, sign in to the Console in your browser. An API token cannot manage billing.

## Buy a PAYG pack

A paid node needs a positive prepaid wallet balance. Before you create the first paid node of a context, buy a PAYG pack.

1. On the **Billing** page, find **Buy Pay-As-You-Go credit** on the **Credit** card.
2. In **Amount**, select a pack ($10, $25, $50, $75, $100, $250, or $500).
3. Select **Buy $** and the amount, for example **Buy $25**. The checkout page of Stripe opens.
4. Enter the payment details and complete the checkout. The Console opens the **Billing** page again.
5. Confirm that the **Credit** card shows the new wallet balance.

The checkout adds no tax. You pay the listed amount.

You can pay with a card, Apple Pay, Google Pay, or Link. The checkout shows Apple Pay and Google Pay only on supported devices.

If you try to create a paid node with no wallet balance, the Console prompts you to fund the context.

## Set auto top-up

1. On the **Credit** card, find **Auto top-up**.
2. In **Add**, select the amount to add.
3. In **When the balance falls below (USD)**, type the threshold.
4. Select **Save auto top-up**.

To stop auto top-up, select **Off** in **Add**, then select **Save auto top-up**.

## Update the card

1. On the **Billing** page, find the **Payment method** card.
2. Select **Update card**. The billing portal opens.
3. In the billing portal, change the card.

## Open the billing portal

The billing portal is a page of Stripe. In the billing portal, you can change the card and read the payment receipts of the context.

1. On the **Billing** page, find the **Invoices & history** card.
2. Select **Open Billing Portal**. The billing portal opens.

## Read your usage and spend

The **Usage & spend** section shows the usage of the current context in the current UTC month. The month starts at 00:00 UTC on the first day of the month. The Console meters compute by the second, with a 60-second minimum per run. The Console meters running storage for each started clock hour, and paused storage after the free paused days.

Only an `admin` sees this section.

![The Usage and spend section of Example Co shows the month-to-date cost, the run rate, and the Daily spend chart.](/docs/console/billing-usage.png)
Callouts: 1 is the **Month to date** value. 2 is the **Run rate** value. 3 is the **Daily spend** chart.

The section shows these values:

| Value | Meaning |
|---|---|
| **Month to date** | The cost of the paid usage from the start of the UTC month to now. |
| **Run rate** | The cost per hour of the paid nodes with the status **Running**. |
| **Projected month** | The month-to-date cost plus the run rate for each hour to the end of the UTC month. |
| **Active nodes** | The number of paid nodes with the status **Running**. |

The section also shows these items:

- The **Daily spend** chart shows daily usage in the last 30 days, in UTC.
- The **Month-to-date by node** table shows the **Node**, **Spec**, **Mode**, **Hours**, and **Cost** of each node.

## Low balance and payment attention

When remaining wallet funds drop below 24 hours of active run rate, the Console sends a low-balance warning.

If the wallet balance falls below zero, a 24-hour grace window starts. Running paid nodes pause at the end of the grace window.

While the context has no remaining balance, the Console blocks these actions:

- Create a paid node.
- Create a paid node from a snapshot.
- Continue a free node on paid usage.

To clear the block, an `admin` does these steps:

1. Open the **Billing** page.
2. Buy a PAYG wallet pack.

When the wallet balance is positive, the Console removes the block.

## Billing managers

A billing manager is an email address. The Console sends billing emails of the context to each verified billing manager. A billing manager gets no Console access, no billing portal access, no receipt access, and no role.

Only an `admin` sees the **Billing Account Managers** card. Each context can have up to 10 billing managers.

A verified billing manager gets an email for these events:

- A payment fails.
- A payment succeeds.
- The context balance drops below 24 hours of active run rate.
- An Always On reservation renewal is 7 days, 3 days, or 24 hours away.

### Add a billing manager

1. On the **Billing** page, find the **Billing Account Managers** card.
2. In **Billing notification email**, enter the email address.
3. Select **Add manager**. The Console sends a verification email to the address.
4. The owner of the address opens the link in the email.
5. The owner of the address selects **Verify billing notifications**.

The card shows the verification status of each address:

| Status | Meaning |
|---|---|
| **Pending** | The Console sent the verification email. The address is not verified. |
| **Verified** | The address gets billing emails. |
| **Expired** | The verification link expired. |
| **Send failed** | The Console could not send the verification email. |

If the status is **Pending**, **Expired**, or **Send failed**, select **Resend verification** to send a new verification email.

### Remove a billing manager

1. On the **Billing Account Managers** card, find the address.
2. Select **Remove**. A confirmation dialog opens.
3. Select **Remove manager**. The address gets no more billing emails.
