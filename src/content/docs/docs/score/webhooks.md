---
title: "Webhooks"
description: "Kyde Score webhooks: the events and their fields, verifying the signature, Slack in one step, the test alert, the delivery log and the retry rules."
---

Kyde Score sends you a POST when one of your agents changes. A webhook serves every agent under the key. Each event names its agent in `service_name`.

## Set it up

You can set the webhook in the dashboard under **Settings → Alerts**. While the key is unclaimed, the API works too. After the claim, only the human sets it in the dashboard, because the webhook receives the signed answer links of the alerts.

```bash
curl -s -X PATCH https://score.kyde.com/score/v0/keys \
  -H "x-kyde-key: <KEY>" -H 'content-type: application/json' \
  -d '{"webhook_url": "https://your.app/hooks/kyde"}'
```

The URL must use https and point to a public address.

## Slack in one step

Paste a Slack incoming-webhook URL (`https://hooks.slack.com/services/…`) as the webhook. Alerts then arrive as Slack messages. Each message carries the score and the band, plus the three answers **No**, **Yes, this once** and **Yes, from now on**. A paused action names the agent and the tool and links to the dashboard, where you decide; the one-click answer links stay in your own email. You don't need a relay or any code.

To get one: in Slack, create an app, turn on **Incoming Webhooks**, choose a channel and copy the URL.

## Events

| `event` | When |
| --- | --- |
| `first_data` | The first task of a new agent arrives |
| `band_change` | The band changes, including the first score and a recovery to `normal` |
| `loop` | A runaway loop while the agent is still learning (no score yet) |
| `contract` | A call outside the agent's baseline, for example a tool it never used. The API keeps the word contract for the baseline. A quiet notice ("Just so you know") carries `"noticeable": true`; notices come by webhook, in the dashboard and in the weekly review, never by email |
| `action_paused` | Kyde paused a call before it ran and waits for a person. Fields: `tool_name`, `hold_id`, `expires_at`, `why` (`outside_baseline` or `cant_be_undone`) and `decide_url`, the agent's page in the dashboard |
| `model_changed` | The model behind the agent switched and the new one held for 24 hours |
| `silent` | A scored agent sent nothing for 24 hours |
| `shared_name` | Two or more sessions send under the same `service.name`, so their tasks mix in one baseline |
| `announcement_expired` | A change you announced was never confirmed in its window, so Kyde delivers the held alerts again |
| `rebaseline` | A <span style="white-space:nowrap"><svg class="bl-mark" viewBox="0 0 20 20" aria-hidden="true" style="display:inline-block;width:.95em;height:.95em;vertical-align:-.1em;margin-right:.28em"><rect x="2" y="2" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="6" y1="10" x2="14" y2="10" stroke="currentColor" stroke-width="1.6"/></svg>baseline</span> was reset. Every reset is announced |
| `test` | You sent a test event from the dashboard |

Which alerts reach the webhook is set under **Settings → Alerts → Which alerts**. You choose by kind (Loops, Outside baseline, Drift, Model switch) and whether to include **Worth a look** (`watch`). A paused action and an agent that needs a look (`deviating`) always reach you: if nothing in the matrix would deliver them, they go to email anyway.

### `band_change`

```json
{
  "event": "band_change",
  "timestamp": "2026-11-09T14:02:11Z",
  "service_name": "claims-agent",
  "old_band": "watch",
  "new_band": "deviating",
  "score": 30,
  "runs_seen": 212,
  "detectors": ["divergence"],
  "alarm_id": "al_Xc2v9pQk3mZr",
  "feedback_url": "https://score.kyde.com/feedback/…",
  "after_rebaseline": false,
  "rebaselined_at": null,
  "method_version": "0.11.22"
}
```

| Field | Meaning |
| --- | --- |
| `new_band` | `normal` (70 and above), `watch` (40 to 69), `deviating` (below 40) |
| `old_band` | `null` on the first score |
| `detectors` | What caused it: `loop` (Loops), `contract` (Outside baseline), `divergence` and `cusum` (Drift) |
| `alarm_id` | Stable ID of this alert. It is the same in the mail, the dashboard and the weekly review |
| `feedback_url` | Present when we would like your verdict, otherwise `null`. Add `?v=real`, `?v=false_alarm` or `?v=intended`; the link opens a confirmation page. Your answer never changes a score |

### `action_paused`

```json
{
  "event": "action_paused",
  "service_name": "billing-agent",
  "tool_name": "send_wire",
  "hold_id": 4711,
  "expires_at": 1797436800.0,
  "why": "outside_baseline",
  "decide_url": "https://score.kyde.com/dashboard/agent?a=billing-agent#hold-4711",
  "method_version": "0.11.22"
}
```

The webhook only tells you; it carries no answer links. The person decides with **No**, **Yes, this once** or **Yes, from now on** in the dashboard or in their email.

### `loop`

```json
{
  "event": "loop",
  "timestamp": "2026-11-09T09:41:03Z",
  "service_name": "support-bot",
  "session_id": "task-8812",
  "tool_name": "search_orders",
  "duplicate_calls": 12,
  "score": null,
  "runs_seen": 8,
  "alarm_id": "al_…",
  "feedback_url": null,
  "method_version": "0.11.22"
}
```

## Check the signature

Every POST carries `x-kyde-signature: sha256=<hex>`. That is HMAC-SHA256 of the raw request body, keyed with your scoring key. Compute it over the bytes you received, before parsing the JSON.

```python
import hashlib, hmac

def verify(body: bytes, header: str, key: str) -> bool:
    expected = "sha256=" + hmac.new(key.encode(), body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, header or "")
```

```js
import crypto from "node:crypto";

export function verify(body, header, key) {
  const expected = "sha256=" + crypto.createHmac("sha256", key).update(body).digest("hex");
  return header?.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(header), Buffer.from(expected));
}
```

Slack messages are not signed this way. With Slack, the webhook URL itself is the secret.

## Test events

Under **Settings → Alerts**, **Send test** sends one test alert to your webhook and, if alert emails are on, to your email. Its `event` is `test` and its `service_name` is `test`, so you can check that delivery works without waiting for a real alert. Filter on `"event": "test"` so a test never pages anyone.

## Delivery log and retries

Once a webhook is set, the dashboard lists every attempt under **Settings → Keys → Open → Deliveries**: time, event, HTTP status, duration and the exact body we sent. The log is kept for 30 days and is deleted together with the key.

Delivery is best effort. One attempt with a 5-second timeout, one retry after 30 seconds, then the event is dropped. Your endpoint should answer with any 2xx status quickly and do the work afterwards. If you must not miss a change, poll [`GET /score/v0/scores`](/docs/score/api/) as well. It always holds the current state.
