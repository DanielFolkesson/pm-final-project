# Experimentation Plan

> **Module 5 · ★ Deliverable 5.** Repo file `05-experimentation/experimentation-plan.md` — part of your submission.
> It becomes the **Experimentation Plan** slide of your Module 6 final deck.

## Overview

Validate the One-Click Compliance Checklist through a **continuous, phased rollout**, not an A/B test. Introduce the new flow in stages across three pilot accounts over four weeks. Compare results with the pre-rollout baseline and monitor each phase before expanding access. This approach supports a controlled transition to the new workflow while keeping compliance quality visible.

## What you're testing

| Element | Detail |
|---|---|
| Hypothesis under test | If fleet coordinators use a pre-filled compliance checklist they can review and correct, average compliance-check time will fall from 14.6 minutes toward 7.3 minutes or less, and more opened workflows will reach the compliance step. |
| Experiment design | Sequential phase-in, with no A/B testing: establish a pre-rollout baseline, enable the new flow for a limited group in the first pilot account, review use and guardrails, then expand to the remaining eligible coordinators/accounts in planned stages. The pilot runs for four weeks across three accounts. |
| Primary metric | Average time from checklist start to successful submission for completed coordinator checks; report the completion rate alongside it to avoid interpreting a faster average while more checks are abandoned. |
| Guardrail metrics | Compliance record completeness does not decline from the pre-pilot baseline; Manager Compliance CSAT remains at or above 3.9/5. |
| Decision rule | **Expand the phase-in** when usage and compliance-step completion are healthy, time trends toward 7.3 minutes or less, and guardrails hold. **Pause and investigate** if completeness falls, CSAT drops below 3.9/5, or coordinators cannot complete the flow. **Iterate** on usability or rollout support if use or completion is low without a guardrail breach; resume expansion after review. |

### Rollout and measurement

1. **Before rollout:** Agree on eligible users and workflow denominator; measure the baseline using the same definitions planned for the pilot. Confirm required fields, photo evidence rules, auditability, instrumentation and support readiness.
2. **Phase 1:** Enable the new flow for a limited group in the first account. Check starts, successful submissions, completion time, abandonment, record completeness and coordinator feedback before widening access.
3. **Phase 2:** Expand to the remaining pilot accounts and eligible coordinators in planned stages. Review the same measures at least weekly and compare each phase with the pre-rollout baseline.
4. **End of week 4:** Assess the full pilot against the decision rule and decide whether to scale, iterate or stop.

This is a before-and-after, phased rollout rather than a randomized experiment. Changes in account mix, workload or other concurrent changes may affect results, so treat findings from three accounts as directional—not proof that the feature alone caused the outcome.

## Findings & decision _(after running it)_

**Not run yet.** The repository contains no pilot results. Record actual results by rollout phase here after measurement; do not treat proposed targets as observed outcomes.
