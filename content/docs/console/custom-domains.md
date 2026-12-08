---
title: "Custom domains"
---

# Custom domains

A custom domain serves the app of a node at a subdomain that you own, for example `app.example.com`. The custom domain shows the same app as the [app URL](/docs/console/apps). The app URL continues to work.

A custom domain serves only a [published app](/docs/console/apps#publish-the-app). Each visitor opens the custom domain without a Console sign-in. If the app is private or taken down, the custom domain returns `404 unknown_host`. You can attach a custom domain to a private app. The custom domain serves the app after you publish the app.

The node page has a **Custom domain** card below the **Apps** card. The card shows each custom domain of the app with its status, its CNAME record, and its TXT record. Each member of the organization can see the card. Only an `admin` can attach, verify, and detach a custom domain.

![The Custom domain card of web-app shows app.example.com with its status, its CNAME record, and its TXT record.](/docs/console/custom-domains-1.png)
Callouts: 1 is the status. 2 is the CNAME record. 3 is the TXT record.

## Before you start

- You must have the `admin` role.
- The node must have an app. To create the app, read [Create the app](/docs/console/apps#create-the-app).
- You must be able to add DNS records for the subdomain at your DNS provider.

Use an exact subdomain with at least three labels, for example `app.example.com`. The Console refuses an apex domain, for example `example.com`, and a wildcard domain, for example `*.example.com`. The Console also refuses each name under `mifune.app`, `mifune.dev`, and `mifune.io`.

## Attach a custom domain

1. Open the node page.
2. On the **Custom domain** card, in **Subdomain**, type the subdomain.
3. Select **Attach**.

The card shows the subdomain with the status **Pending verification**. The card also shows the two DNS records for the subdomain.

## Add the DNS records

Add the two records at your DNS provider. To copy a name or a value, select the copy button next to it.

| Type | Name | Value |
|---|---|---|
| CNAME | `<subdomain>` | `fallback.mifune.app` |
| TXT | `_mifune-verify.<subdomain>` | `mifune-verify=<token>` |

`<token>` is the ownership token that the card shows. The TXT record proves that you own the subdomain. The CNAME record sends the traffic of the subdomain to Mifune.

## Verify the custom domain

Mifune checks the DNS records each minute. To check the records immediately, select **Verify** next to the custom domain.

When the TXT record and the CNAME record are correct, the status changes to **Verified, waiting for TLS**. Mifune then gets a TLS certificate for the subdomain. When the certificate is active, the status changes to **Active**. The custom domain then serves the app.

If a check fails, the card shows the problem below the records, for example `CNAME app.example.com does not point to fallback.mifune.app`. Correct the record at your DNS provider. Then select **Verify**.

## Custom domain statuses

| Status | Meaning |
|---|---|
| **Pending verification** | Mifune did not find the correct TXT record and CNAME record yet. |
| **Verified, waiting for TLS** | The DNS records are correct. Mifune waits for the TLS certificate. |
| **Active** | The custom domain serves the published app. |
| **Verification failed** | The checks did not pass within 24 hours. |

A custom domain gets 24 hours to pass the DNS checks after you attach it. After the DNS checks pass, the custom domain gets 24 hours more to get an active TLS certificate. If a time limit ends, the status changes to **Verification failed**.

To try again, correct the records and select **Verify**. A custom domain that stays in **Verification failed** for 7 days expires. The card removes the expired custom domain, and the subdomain becomes free.

## Detach a custom domain

You must have the `admin` role.

1. On the **Custom domain** card, find the custom domain.
2. Select **Detach**.

The card removes the custom domain. The subdomain stops serving the app and returns `404 unknown_host`. Mifune also removes the subdomain from its TLS certificate provider. Then remove the two DNS records at your DNS provider.

After you detach a subdomain, each organization can attach it again.

## Custom domains and the app

| App change | Result for the custom domain |
|---|---|
| [Unpublish](/docs/console/apps#unpublish-the-app) | The custom domain returns `404 unknown_host`. The custom domain stays attached. When you publish the app again, the custom domain serves the app again. |
| [Takedown](/docs/console/apps#limits-and-abuse) | The custom domain returns `404 unknown_host`. You cannot attach a new custom domain to a taken-down app. |
| [Remove the app](/docs/console/apps#remove-the-app) | Mifune detaches each custom domain of the app at once. The custom domain returns `404 unknown_host`. |
| [Fork](/docs/console/nodes#fork) | The custom domains stay with the app of the source node. The fork gets no custom domain. |
| [Destroy](/docs/console/nodes#destroy) | Mifune detaches each custom domain of the app at once. The custom domain returns `404 unknown_host`. |

## Limits

An organization can have at most 20 custom domains. The limit counts each custom domain in the **Pending verification**, **Verified, waiting for TLS**, **Active**, and **Verification failed** statuses. To make space, detach a custom domain.

One subdomain can serve only one app at a time.

## Errors

| Code | Console message | Action |
|---|---|---|
| `CUSTOM_HOSTNAME_INVALID` | `Enter an exact subdomain such as app.example.com. Apex and wildcard domains are not supported.` | Type an exact subdomain with at least three labels. |
| `CUSTOM_HOSTNAME_RESERVED` | `Mifune domains cannot be attached as custom domains.` | Use a subdomain of a domain that you own. |
| `CUSTOM_HOSTNAME_TAKEN` | `This domain is attached to another app.` | Detach the subdomain from the other app first, or use a different subdomain. |
| `CUSTOM_HOSTNAME_LIMIT_REACHED` | `An organization holds at most 20 custom domains.` | Detach a custom domain. Then attach the new custom domain. |
| `CUSTOM_HOSTNAME_STALE_PROOF` | `The TXT record holds an old ownership token. Mifune issued a new token. Replace the TXT value, then verify again.` | Copy the new TXT value from the card. Replace the TXT value at your DNS provider. Then select **Verify**. |
| `CUSTOM_DOMAINS_UNAVAILABLE` | `Custom domains are not available right now. Try again later.` | Try again later. |
| `APP_TAKEN_DOWN` | `A platform admin took this app down. It stays private until a platform admin clears the takedown.` | Read [Limits and abuse](/docs/console/apps#limits-and-abuse). |

`CUSTOM_HOSTNAME_STALE_PROOF` occurs when the TXT record holds the token of an earlier attachment of the same subdomain. For example, a different organization attached the subdomain before, and the old TXT record stays.
