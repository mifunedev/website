---
title: "Free tier"
---

# Free tier

The free tier of the [Mifune Console](/docs) needs an approved access review. The access review is a closed-beta application about how you plan to use the Console. The review is free, and you do not need a credit card.

A prepaid credit purchase of $25 or more skips the access review, but it includes no free hours. For the two ways in, read [Get access](/docs/console/getting-started#get-access).

## What the free tier includes

- Up to two free nodes with the `n2` or `n4` spec, live or paused. For spec sizes, read [Nodes](/docs/console/nodes#node-specs).
- A one-time 12-hour starter allowance shared across your free nodes, with no calendar expiration.
- $0 paused storage for up to 7 days.
- Idle auto-pause configurable from 2 to 60 minutes.
- No credit card and no SSH key.

The Console counts the time in which each free node status is **Running**. A paused free node uses no free hours.

The 12-hour starter allowance is one-time and has no calendar expiration. The allowance does not reset each month.

When the free hours run out, add a payment method and buy at least $10 of credit on the **Billing** page. If you add a payment method, free-hour use stops. If you remove the payment method, you return to the free hours that remain. During evaluation, an admin can grant extra credit and nodes on request.

## Who can use the free tier

The free tier is available only for personal accounts, in your personal space. Only the owner of the personal space can create a free node. An organization cannot have a free node.

You can have up to two free nodes at a time, live or paused. Paused free nodes count toward the two-node limit. If you have two free nodes, destroy a free node before you create a new free node.

Each applicant for the free tier waits for the result of the access review. Some applicants join a waitlist. If the Console cannot admit you, it shows the message "Free-tier enrollment is full."

To create a free node, follow [Getting started](/docs/console/getting-started#create-your-first-free-node).

## Limits of a free node

- A free node uses the `n2` or `n4` spec.
- Manual pause allows at most one paused free node per user. If you already have one paused free node, resume or destroy it before you pause another free node.
- Idle auto-pause pauses an idle free node after your timeout of 2 to 60 minutes.
- When the 12-hour starter allowance runs out, cutoff pause pauses both running free nodes.
- You cannot create a snapshot of a free node. The Console keeps only the snapshot that Pause saves.
- On a free node, Destroy also deletes the snapshot of the node.

For more information about snapshots, read [Snapshots](/docs/console/snapshots).

For the free-tier rules in the terms of service, read [Charges and metering](https://console.mifune.dev/legal/terms#charges-and-metering).

## Track your free hours

The Console shows your remaining starter hours in these locations:

- The node page of the free node shows **Free hours left**.

  ![The Billing card of a running free node shows the free hours left.](/docs/console/free-tier-1.png)
  Callouts: 1 is the **Billing** card with **Free hours left**.

- The **Billing** page shows the **Free starter hours** card with **Used** and **Remaining**.
- The **Nodes** page shows the free hours left.

## When the free hours run out

When the 12-hour starter allowance runs out, cutoff pause pauses each running free node. If both free nodes run at cutoff, cutoff pause pauses both nodes. The node keeps its disk. Running processes stop, and the node loses the data in memory. The node status changes to **Paused**.

The **Nodes** page shows a banner with the **Continue on paid usage** button. The node page shows the **Free starter hours used** card with the **Files expire** date and the **Paid rate** of the node. The paid rate shows compute per hour plus storage per started hour.

To keep running the node after the starter allowance ends, select **Continue on paid usage**. The node moves to paid billing.

## Workspace retention

A paused free node keeps its workspace at $0 paused storage for up to 7 days. The 7 days start when the node pauses. If you do not resume the node within 7 days, the Console deletes the workspace.

Two days before the workspace expires, the **Billing** page shows a notice with the expiry date. After the starter hours run out, the **Nodes** page also shows the notice.

To keep the workspace beyond the 7-day retention window, select **Continue on paid usage**.

## Continue on paid usage

**Continue on paid usage** moves a free node to paid billing. These changes occur:

- The node moves to hourly billing at the rates of its spec (`n2` or `n4`). The node does not return to the free tier.
- The 7-day free-tier workspace expiry no longer applies.
- The node stays paused. Billing starts when you resume the node.

After the change, the node is a paid node. While the node status is **Running**, the Console bills compute by the second, with a 60-second minimum per run. Running storage for the included disk bills for each started clock hour. For the billing rules of a paid node, read [Billing](/docs/console/billing). For the price, read [mifune.dev/pricing](https://mifune.dev/pricing).

### Who can continue on paid usage

You must have the `operator` role or a higher role. In your personal space, you have the `admin` role. If your role is lower, the card shows "Ask an operator to continue this node on paid usage."

The personal space must have prepaid wallet funds. Without a balance, buy a PAYG pack on the **Billing** page. If you select **Continue on paid usage** without a balance, the checkout page opens for a $25 pack. For wallet packs, read [Billing](/docs/console/billing).

### Steps

1. Open the node page of the paused free node.
2. Select **Continue on paid usage**. A confirmation dialog opens.

   ![A paused free node shows the Continue on paid usage button.](/docs/console/free-tier-2.png)
   Callouts: 1 is the **Free starter hours used** card. 2 is the **Continue on paid usage** button.

3. In the confirmation dialog, select **Continue on paid usage**. The Console shows a message that the node now runs on paid usage.
4. To start the node, select **Resume**, then select **Resume node**.
