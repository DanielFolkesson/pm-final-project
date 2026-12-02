# Hypothesis & Success Metrics

> **Module 3 · ★ Deliverable 3.** Repo file `03-analytics/hypothesis-and-metrics.md` — part of your submission.
> Do the lab in the **Module 3 · Exercise Guide** (linked from the Module 3 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It feeds the **Problem, Value & Hypothesis** slide of your Module 6 final deck.

## Hypothesis inputs

| Element | Response |
|---|---|
| **Qualitative evidence (M2)** | The M2 synthesis reports that core workflows require excessive steps, leading users to bypass platform processes in favor of faster manual alternatives. It also reports that workarounds signal declining trust in RouteLogic as the system of record. No verbatim interview quote is available in the repository. |
| **Quantitative evidence (M3)** | Compliance Checks take **14.6 minutes** for coordinators, versus a **3-minute benchmark**. Workflow completion falls from **71%** after route assignment to **48%** at compliance logging. Coordinator Compliance CSAT is **2.2/5**, despite **77%** daily coordinator use of the Compliance Checklist. |
| **Persona** | **Fleet coordinator:** manages daily dispatch and wants to complete the workflow quickly and accurately. The confirmed friction is a slow compliance step, after which many coordinators do not complete the workflow. |
| **Problem** | Coordinators spend too long logging compliance checks, causing workflow abandonment and contributing to time lost through manual workarounds. |
| **Strategic outcome** | Faster compliance logging should increase workflow completion and reduce manual workarounds. This could improve coordinator satisfaction and reduce complexity-driven churn risk. |
| **Primary success metric** | Average time to complete a compliance check for coordinators; also track completion rate so faster times are not caused by only measuring successful completions. |
| **Guardrail metric** | Manager Compliance CSAT must not fall below its current **3.9/5**; compliance record completeness must not decline. |
| **Decision window** | Run a 4-week pilot with 3 accounts. Proceed toward broader release if average compliance-check time improves toward 7.3 minutes or less, completion improves, and guardrails hold. |

## Finalized product hypothesis

> Based on M2 evidence that frontline workflows require excessive steps and users turn to manual alternatives, and M3 data showing coordinators spend an average of 14.6 minutes on compliance checks versus a 3-minute benchmark, I believe simplifying compliance logging will help fleet coordinators finish this high-friction step and continue their dispatch workflow. Over a 4-week pilot with 3 accounts, I expect average compliance-check time to improve toward 7.3 minutes or less and completion at the compliance step to improve from its current 48%, reducing the need for workarounds. I will protect compliance record completeness and Manager Compliance CSAT (currently 3.9/5 or higher), then decide whether to scale, iterate, or stop based on the results.

### Why this bet

Compliance logging is the clearest point where coordinator effort and workflow abandonment converge. It takes nearly five times longer than the benchmark, and completion falls from 71% after route assignment to 48% at compliance logging. Because 77% of coordinators use the Compliance Checklist daily, the problem affects a core workflow rather than an optional feature. Its 2.2/5 coordinator CSAT shows that frequent use does not mean the experience is working.

### Expected behavior change

If compliance logging becomes faster and easier, more coordinators should complete the compliance step and continue through the daily dispatch workflow. That should reduce reliance on manual workarounds, which the snapshot reports cost an average of 31 minutes per day. The snapshot does not clarify whether this 31-minute figure is coordinator-specific, so establish the coordinator-only baseline before evaluating the pilot.

### Business connection

Four of five accounts cite complexity as a churn reason, and coordinator NPS has dropped 30 points over two years. Simplifying a high-frequency, low-satisfaction workflow is intended to reduce coordinator frustration and complexity-driven churn risk. The effect on retention and revenue still needs validation.

### What would disprove it

The hypothesis is not supported if compliance-check time falls but workflow completion or time lost to workarounds does not improve. It should also be stopped or redesigned if Manager Compliance CSAT drops below 3.9/5 or compliance record completeness declines.

## Success metrics

The **north-star metric** captures the user and business outcome the initiative ultimately aims to improve. The primary metric tests whether the change fixes the targeted compliance bottleneck; supporting metrics show whether the improvement translates into completed workflows. Guardrails ensure simplification does not sacrifice compliance quality or value to managers.

| Metric | Type | Proposed target | How to measure / why it matters |
|---|---|---|---|
| Coordinator daily time lost to manual workarounds | **North star (outcome)** | Reduce from a validated coordinator-only baseline; the snapshot's **31 minutes/day** is not clearly role-specific. Set a reduction threshold before the pilot. | Ask coordinators to record daily minutes spent on work outside RouteLogic to complete dispatch tasks. This reflects the time tax and workaround behavior the strategy aims to reduce. |
| Average compliance-check completion time | **Primary success (leading)** | Reduce by at least **50%**, from **14.6 to 7.3 minutes or less**. | Measure elapsed time from starting to successful submission for completed coordinator checks; report the completion rate alongside it so faster time cannot mask more abandoned attempts. |
| Compliance-step completion rate | **Supporting (behavior)** | Improve from the current **48%** of opened workflows reaching logged compliance; define the exact target before the pilot. | Track workflows with a logged compliance check divided by workflows that opened RouteLogic, matching the snapshot's funnel denominator. Confirms coordinators finish the step, not just move through it faster. |
| Coordinator Compliance CSAT | **Supporting (experience)** | Improve from **2.2/5**. | Repeat the same role-specific satisfaction question after the pilot to see whether perceived friction improves. |
| Manager Compliance CSAT | **Guardrail (quality/value)** | Remain at or above **3.9/5**. | Ensures a simpler coordinator workflow does not reduce managers' confidence in compliance capabilities. |
| Compliance record completeness | **Guardrail (quality)** | No decline from the pre-pilot baseline. | Audit required fields and evidence on submitted records; speed must not come at the cost of complete, usable records. |

Targets beyond snapshot baselines are proposed for validation, not observed results.

## Key learning

My hypothesis evolved from broad driver trust and proof-of-delivery issues to a coordinator compliance bottleneck supported by workflow and CSAT data.
