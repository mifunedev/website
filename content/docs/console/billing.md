---
title: "Billing"
---

# Billing

The [Mifune Console](/docs) bills paid usage from a prepaid pay-as-you-go (PAYG) wallet. Compute bills by the second while a node status is **Running**, with a 60-second minimum. For the all-in running rate of each node spec, read [Nodes](/docs/console/nodes#node-specs) or [mifune.dev/pricing](https://mifune.dev/pricing).

AI usage is not included. Your AI provider bills you directly.

A free node needs no card. For the free tier, read [Free tier](/docs/console/free-tier).

## PAYG wallet

You fund a context with prepaid pay-as-you-go (PAYG) wallet packs. PAYG is the paid path for solo developers, small teams, agencies, and organizations.

- **Packs**: $10, $25, $50, $75, $100, $250, or $500, with no monthly commitment.
- **Shared wallet**: an organization shares one wallet across its members and its brains.
- **No expiry**: usage drains the wallet funds of the context. Wallet funds never expire.
- **Included**: 3 free paused days per paused node and manual snapshots.

### Compute and paused storage

- **Per-second compute**: the Console bills running compute by the second while a node status is **Running**, with a 60-second minimum. Running rates include the base disk.
- **Paused storage**: paused nodes incur no compute charge. PAYG includes 3 free paused days. After the free paused window, warm paused storage costs $0.14/GB-mo and cold R2 storage costs $0.05/GB-mo.

## Billing for each context

Each context has its own billing. The wallet balance, the card, and the usage of a context cover only that context. Your personal space has its own billing. Each organization has its own billing.

To open the billing of a context, do these steps:

1. In the context switcher, select the context.
2. Open the user menu. The user menu shows your GitHub login.
3. Select **Billing**. The **Billing** page opens.

   ![The Billing page of Example Co shows the Billing current badge, the Payment method card, and the Invoices and history card.](/docs/console/billing-3.png)
   Callouts: 1 is the **Billing current** badge. 2 is the **Update card** button. 3 is the **Open Billing Portal** button.

The status badge at the top of the **Billing** page shows one of these values:

- **Billing current**: the context has a wallet balance in good standing.
- **Payment attention needed**: the wallet balance is empty.

## Who can manage billing

You must have the `admin` role in the context to manage billing. In your personal space, you have the `admin` role.

An `admin` can do these actions:

- Buy a prepaid PAYG wallet pack ($10, $25, $50, $75, $100, $250, or $500).
- Add or update the card.
- Open the billing portal.
- Read the usage and spend of the context.
- Add a billing manager.
- Remove a billing manager.

A member with the `viewer` role or the `operator` role can open the **Billing** page. The page shows the billing status. The page does not show the billing buttons. The **Payment method** card shows "Ask an admin of" and the name of the context.

To manage billing, sign in to the Console in your browser. An API token cannot manage billing.

## Buy a PAYG pack

A paid node needs a positive prepaid wallet balance. Before you create the first paid node of a context, buy a PAYG pack.

1. On the **Billing** page, select a PAYG pack ($10, $25, $50, $75, $100, $250, or $500). The checkout page of Stripe opens.
2. Enter the payment details and complete the checkout. The Console opens the **Billing** page again.
3. Confirm that the **Billing** page shows the new wallet balance.

If you try to create a paid node with no wallet balance, the Console prompts you to fund the context.

## Update the card

1. On the **Billing** page, find the **Payment method** card.
2. Select **Update card**. The billing portal opens.
3. In the billing portal, change the card.

## Open the billing portal

The billing portal is a page of Stripe. In the billing portal, you can change the card and read the payment receipts of the context.

1. On the **Billing** page, find the **Invoices & history** card.
2. Select **Open Billing Portal**. The billing portal opens.

## Read your usage and spend

The **Usage & spend** section shows the usage of the current context in the current UTC month. The Console meters running compute by the second (60-second minimum) and tracks paused storage after the free paused window.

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

If the wallet balance falls below zero, the status badge shows **Payment attention needed**, and a 24-hour grace window starts. Running paid nodes pause at the end of the grace window.

While the context has no remaining balance, the Console blocks these actions:

- Create a paid node.
- Create a paid node from a snapshot.
- Continue a free node on paid usage.

To clear the block, an `admin` does these steps:

1. Open the **Billing** page.
2. Buy a PAYG wallet pack.

When the wallet balance is positive, the Console removes the block. The status badge shows **Billing current**.

## Billing managers

A billing manager is an email address. The Console sends billing emails of the context to each verified billing manager. A billing manager gets no Console access, no billing portal access, no receipt access, and no role.

Only an `admin` sees the **Billing Account Managers** card. Each context can have up to 10 billing managers.

A verified billing manager gets an email for these events:

- A payment fails.
- A payment succeeds.
- The context balance drops below 24 hours of active run rate.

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
