---
title: "Kyde, hosted"
description: "How Kyde works: a per-agent baseline from the first 30 tasks over at least 3 days, deterministic detectors, a 0 to 90 score per task and three bands."
---

Kyde is a hosted service at `score.kyde.com`. Your agents send OpenTelemetry. Kyde learns each agent's normal behavior and scores every later task against it.

## How it works

1. **Identify.** Each agent is one OpenTelemetry `service.name`. One key covers all agents under it.
2. **Learn.** The first 30 tasks of an agent, spread over at least 3 days, become its <span style="white-space:nowrap"><svg class="bl-mark" viewBox="0 0 20 20" aria-hidden="true" style="display:inline-block;width:.95em;height:.95em;vertical-align:-.1em;margin-right:.28em"><rect x="2" y="2" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="6" y1="10" x2="14" y2="10" stroke="currentColor" stroke-width="1.6"/></svg>baseline</span>. Meanwhile its status is `learning`. Until then it reports loops, and quietly flags payments, deletions and sends.
3. **Score.** Every later task gets a score from 0 to 90; 90 is the highest score, when no alert affects it. It counts the alarms of the last 20 tasks, so an agent that settles back recovers. The detectors are plain statistics, no LLM: CUSUM for sudden shifts, windowed Jensen-Shannon divergence for slow drift, duplicate calls for loops, counted only when your exporter sends the parameter hash `kyde.args.digest`. After learning, Kyde flags a tool the agent never used for that task.
4. **Tell.** Read the scores any time over the API or MCP. A signed webhook fires on every band change and every rebaseline.

## The baseline

The baseline holds what Kyde learned about one agent: the tools it uses with the highest count per task, its targets as fingerprints, its model and its mix of tool calls. An action outside it reaches you: a new tool, a new target, a loop or a model change. You answer No, Yes this once, or Yes from now on. The last one adds the action to the baseline. On kyde.com the baseline is drawn as a frame with a line inside; see [The baseline](/score/#baseline).

## Bands

| Score | Band | Meaning |
| --- | --- | --- |
| 70 to 90 | `normal` | Consistent with the learned baseline |
| 40 to 69 | `watch` | Drifting, worth a look |
| 0 to 39 | `deviating` | Behavior has shifted from the baseline |

## Reproducible

The baseline is fingerprinted (`baseline_fingerprint`) and every score names the method it was computed with (`method_version`). Scores stay comparable over time. The base detectors (CUSUM, Jensen-Shannon divergence) are open source, the check for tools an agent never used is Kyde's own: [kydehq/behavioral-drift-detection](https://github.com/kydehq/behavioral-drift-detection).

## What Kyde reads

Call metadata only: which tool, in which order, how long, whether it failed. Attributes pass a deny-by-default allowlist before anything is stored. Prompts and payload bodies are never stored. See [Limits and privacy](/docs/score/limits/).

## Effect on the agent

None. Export is asynchronous. If Kyde is slow or down, the agent runs as before. Over a limit, Kyde drops records and marks the score degraded; it never returns an error to your exporter.

## Next

- [Quickstart](/docs/score/quickstart/): first score in a few minutes
- [Kyde Control](/docs/control/): stop an agent when its score falls
