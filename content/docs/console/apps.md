---
title: "Apps"
---

# Apps

> **Preview:** Apps and app URLs are not yet available in production Console.

An app serves one port of a node at a private web address. Each node can have one app. The app URL has this shape:

```text
https://<alias>.mifune.app
```

`<alias>` is the alias of the node. A new node uses its generated alias. To set a short name, read [Edit alias](/docs/console/nodes#edit-alias).

Apps use the app domain `mifune.app`. The Console, each tool hostname, and each SSH name stay on `mifune.dev`. For tool hostnames, read [Connect to a node](/docs/console/connect).

A new app is private. Only the operators and the admins of the organization of the node can open the app URL. An `admin` can [publish](#publish-the-app) the app. Then each visitor can open the app URL without a sign-in.

## Create the app

You must have the `operator` role.

1. On the node, start your app. The app must listen on a TCP port.
2. Open the node page. Find the **Apps** card. The card shows "No app yet" and the app URL.
3. In **Port**, type the port of your app. The default port is `3000`.
4. Select **Create app**.

The status shows **Starting**. When the app answers its first check, the status shows **Ready**.

The port must be from 1 to 65535. The node tools use the ports 22, 3389, 8080, 3773, 18080, and 13773. The Console refuses these ports with the message `This port is reserved for node tools.`

## Open the app

1. Open the node page.
2. On the **Apps** card, select the app URL. The app opens in a new browser tab.

The URL is a link only when the status is **Ready**. To copy the URL, select the copy button next to the URL.

Each request to the app URL gets one of these results. The **Custom domain** column shows the result for an active [custom domain](/docs/console/custom-domains) of the app.

| Who opens the URL | Private app | Published app | Custom domain |
|---|---|---|---|
| An `operator` or an `admin` of the organization of the node | The app opens. | The app opens. | Published app: the app opens. Private app: `404 unknown_host`. |
| A `viewer` of the organization of the node | `403 forbidden` | The app opens. | Published app: the app opens. Private app: `404 unknown_host`. |
| A user of a different organization | `403 forbidden` | The app opens. | Published app: the app opens. Private app: `404 unknown_host`. |
| A signed-out browser | The Console sign-in page opens. | The app opens. | Published app: the app opens. Private app: `404 unknown_host`. |
| An anonymous API request or WebSocket | Refused | The app answers. | Published app: the app answers. Private app: `404 unknown_host`. |

A custom domain uses no Console sign-in. A member of the organization gets the same result as each other visitor.

Publish changes only the app URL. A [tool hostname](/docs/console/connect) is never public. To open the terminal, the editor, or T3, use **Connect** in the Console.

## App statuses

| Status | Meaning |
|---|---|
| **Starting** | The app did not answer its first check yet. The app URL returns `503 app_starting`. |
| **Ready** | The app answered its check. The app URL serves the app. |
| **Unavailable** | The app URL returns `503 app_unavailable`. The **Apps** card shows the reason. |

An **Unavailable** app shows one of these reasons:

| Reason | Meaning | Action |
|---|---|---|
| `APP_NOT_READY` | The app did not answer its readiness check. | Start the app on the node. Then select the actions button of the app, and select **Retry**. |
| `APP_PORT_UNSUPPORTED` | The image of the node does not support app forwarding. | Use a node image with app support. Select **Retry**. |

## Change the port

You must have the `operator` role. If the app has the **Public** or the **Taken down** badge, you must have the `admin` role.

1. On the **Apps** card, select the actions button of the app.
2. Select **Change port…**.
3. In **Port**, type the new port.
4. Select **Save**.

The app URL does not change. The status shows **Starting** until the app answers on the new port.

## Publish the app

> **Preview:** Publish is not yet available in production Console.

Publish makes the app URL public. Each visitor can then open the app URL, call its API, and open its WebSockets without a Console sign-in. Your app can keep its own login. Mifune adds no sign-in in front of a published app.

Publish opens no port of the VM. Mifune serves the published app through the app URL only.

You must have the `admin` role. The app must be private.

1. On the **Apps** card, select the actions button of the app.
2. Select **Publish…**.
3. Read the confirmation: `Anonymous visitors will reach <app URL> without signing in. Unpublish the app to make it private again.`
4. Select **Publish app**.

The **Apps** card shows the **Public** badge next to the status.

To serve the published app at a subdomain that you own, read [Custom domains](/docs/console/custom-domains).

If a platform admin took the app down, the Console refuses the publish with `APP_TAKEN_DOWN`. For takedowns, read [Limits and abuse](#limits-and-abuse).

If the node has restricted access, the Console refuses the publish with `NODE_RESTRICTED`. Read [Restricted access](#restricted-access).

## Unpublish the app

> **Preview:** Unpublish is not yet available in production Console.

Unpublish makes a published app private again.

You must have the `operator` role.

1. On the **Apps** card, select the actions button of the app.
2. Select **Unpublish**.

The **Public** badge goes away. A new anonymous request to the app URL fails within 3 seconds. An open anonymous stream, for example a WebSocket, closes within 6 seconds. The operators and the admins of the organization can still open the app URL. Each [custom domain](/docs/console/custom-domains) of the app returns `404 unknown_host`.

## Restricted access

> **Preview:** Restricted access is not yet available in production Console.

Restricted access is a setting of the node. A restricted node serves no public app. The app of a restricted node stays private. Only the operators and the admins of the organization of the node can open the app URL. The **Restricted access** card on the node page shows the setting.

| Setting | Meaning |
|---|---|
| **Off** | The default. An `admin` can publish the app of the node. |
| **On** | The node serves no public app. The Console refuses each publish. |

An `admin` sees a switch on the card. Each other member sees **On** or **Off**.

### Turn on restricted access

You must have the `admin` role. The node must have no published app.

1. Open the node page.
2. If the app has the **Public** badge, [unpublish the app](#unpublish-the-app).
3. On the **Restricted access** card, select the switch.

The Console shows the message `Restricted access is on.`

While the node has a published app, you cannot select the switch. The card shows the message `Unpublish these apps before you turn on restricted access:` and the name of each published app. The default app shows as **Default app**.

To turn off restricted access, select the switch again. The Console shows the message `Restricted access is off.` You can turn off restricted access at any time.

### Results of restricted access

| Action or visit | Result |
|---|---|
| Open the app URL | The rows for a private app in [Open the app](#open-the-app) apply. |
| Open a [custom domain](/docs/console/custom-domains) of the app | `404 unknown_host`. A custom domain serves only a published app. |
| Publish the app | The Console refuses the publish with `NODE_RESTRICTED`: `This node uses restricted access. A restricted node serves no public app.` |
| [Promote](/docs/console/nodes#promote-a-fork) a published app to a restricted fork | The Console refuses the promotion with `NODE_RESTRICTED`. A private app can move to a restricted fork. |

Restricted access changes only the app URL and its custom domains. A [tool hostname](/docs/console/connect) is never public.

## Limits and abuse

> **Preview:** App connection limits and takedown are not yet available in production Console.

### Connection limits

| Limit | Value |
|---|---|
| Open connections to one app | 200 |
| Open connections to all apps of one organization | 1,000 |

A connection above a limit gets `429 app_connection_limit`. The limits keep one app from slowing the apps of other organizations.

Shared caches do not keep app responses. Each request goes to your app.

### Abuse

Do not use a published app for phishing, malware, or other abuse. Mifune checks each published app against a safe-browsing list. A platform admin can take down an app that serves abuse. A platform admin can also unpublish all published apps at one time.

A taken-down app is not public. A new anonymous request fails within 3 seconds. An open anonymous stream closes within 6 seconds. The **Apps** card shows the **Taken down** badge.

You cannot publish a taken-down app. The Console refuses the publish with this message:

```text
A platform admin took this app down. It stays private until a platform admin clears the takedown.
```

Only a platform admin can clear a takedown.

To report abuse on an app URL, send an email to [abuse@mifune.app](mailto:abuse@mifune.app). Include the app URL.

## Remove the app

You must have the `admin` role.

1. On the **Apps** card, select the actions button of the app.
2. Select **Remove…**.
3. Select **Remove app**.

The app URL stops working. Mifune detaches each [custom domain](/docs/console/custom-domains) of the app. If the node has a custom alias, the removal also retires the custom alias for good. For retired aliases, read [Edit alias](/docs/console/nodes#edit-alias).

## Sign out and app access

When you sign out of the Console, your app access ends. A new request to the app URL fails within 3 seconds. An open stream, for example a WebSocket, closes within 6 seconds. The same limits apply when an admin removes you from the organization.

## The app and the node lifecycle

| Node action | Result for the app URL |
|---|---|
| [Pause](/docs/console/nodes#pause) | The URL stays. An `operator` or an `admin` who opens the URL goes to the wake page of the node. For a published app, each other visitor gets `503 app_paused` with a `Retry-After` header. That visit does not resume the node. |
| [Resume](/docs/console/nodes#resume) | The URL returns `503 app_starting` until the app passes its check. If the check fails, the **Apps** card shows the reason. |
| [Fork](/docs/console/nodes#fork) | The fork gets its own private app URL. The app of the fork is not published. The source URL continues to serve the source node. |
| [Destroy](/docs/console/nodes#destroy) | The URL returns `404 unknown_host`. The alias stays held. |
