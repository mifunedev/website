---
title: "Apps"
---

# Apps

An app serves one port of a node at a private web address. Each node can have one app. The app URL has this shape:

```text
https://<alias>.mifune.app
```

`<alias>` is the alias of the node. A new node uses its generated alias. To set a short name, read [Edit alias](/docs/console/nodes#edit-alias).

Apps use the app domain `mifune.app`. The Console, each tool hostname, and each SSH name stay on `mifune.dev`. For tool hostnames, read [Connect to a node](/docs/console/connect).

The app is private. Only the operators and the admins of the organization of the node can open the app URL.

![The Apps card of web-app shows the app URL, the port, and the Ready status.](/docs/console/apps-1.png)
Callouts: 1 is the app URL. 2 is the port. 3 is the status.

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

Each request to the app URL gets one of these results:

| Who opens the URL | Result |
|---|---|
| An `operator` or an `admin` of the organization of the node | The app opens. |
| A `viewer` of the organization of the node | `403 forbidden` |
| A user of a different organization | `403 forbidden` |
| A signed-out browser | The Console sign-in page opens. |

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

You must have the `operator` role.

1. On the **Apps** card, select the actions button of the app.
2. Select **Change port…**.
3. In **Port**, type the new port.
4. Select **Save**.

The app URL does not change. The status shows **Starting** until the app answers on the new port.

## Remove the app

You must have the `admin` role.

1. On the **Apps** card, select the actions button of the app.
2. Select **Remove…**.
3. Select **Remove app**.

The app URL stops working. If the node has a custom alias, the removal also retires the custom alias for good. For retired aliases, read [Edit alias](/docs/console/nodes#edit-alias).

## Sign out and app access

When you sign out of the Console, your app access ends. A new request to the app URL fails within 3 seconds. An open stream, for example a WebSocket, closes within 6 seconds. The same limits apply when an admin removes you from the organization.

## The app and the node lifecycle

| Node action | Result for the app URL |
|---|---|
| [Pause](/docs/console/nodes#pause) | The URL stays. An `operator` or an `admin` who opens the URL goes to the wake page of the node. |
| [Resume](/docs/console/nodes#resume) | The URL returns `503 app_starting` until the app passes its check. If the check fails, the **Apps** card shows the reason. |
| [Fork](/docs/console/nodes#fork) | The fork gets its own private app URL. The source URL continues to serve the source node. |
| [Destroy](/docs/console/nodes#destroy) | The URL returns `404 unknown_host`. The alias stays held. |
