# Strategic Discovery Map: RouteLogic Velocity

## Strategic crisis

RouteLogic's enterprise reporting and compliance capabilities are valuable, but its heaviest daily users struggle to complete core work quickly. Fleet coordinators use the product daily (77%), yet each compliance check takes **14.6 minutes against a 3-minute benchmark**, coordinators rate compliance **2.2/5**, and coordinator NPS has fallen **30 points**. Four of five accounts cite complexity as a churn reason. If nothing changes over the next 12 months, customers may move to simpler competitors, putting renewals, new business, revenue and market share at risk.

## What changed after analytics

Module 1 and 2 discovery focused on drivers: crashes, offline access and failed proof-of-delivery uploads. Module 3 analytics showed that the largest measurable time sink is **coordinator compliance logging**. Workflow completion falls from 71% after route assignment to 48% at the compliance step, the steepest drop in the funnel. The strategy therefore makes the coordinator the primary persona and treats driver reliability as a supporting theme.

## People and jobs

| Priority | Who | Job to be done | Current pain |
|---|---|---|---|
| **Primary** | Fleet coordinators | Assign routes, complete compliance checks and hand off shifts accurately. | Compliance checks take 14.6 min (benchmark: 3 min), re-entering data the system already holds; many workflows stall at this step. |
| Secondary | Delivery drivers | Start routes, complete deliveries and record proof of delivery. | Crashes, unreliable offline access and failed uploads make work hard to complete with confidence. |
| Stakeholder | Fleet and compliance managers | Rely on complete, audit-ready records and operational visibility. | Slow or abandoned compliance steps and offline workarounds weaken the system of record. |

## Evidence-to-outcome map

```mermaid
flowchart TD
    A["Compliance check: 14.6 min vs. 3-min benchmark"]
    B["Completion drops 71% to 48% at compliance"]
    C["Re-entering data the system already holds"]
    D["Reliability and sync issues for drivers"]
    A --> F["Coordinators cannot complete daily compliance work quickly"]
    B --> F
    C --> F
    D --> G
    F --> G["Paper, screenshots, calls and external tools"]
    G --> H["Low compliance CSAT (2.2/5) and NPS down 30 points"]
    H --> I["Churn risk: 4 of 5 accounts cite complexity"]
    J["Bet: pre-filled one-click compliance checklist"] --> K["Average check time 14.6 min to 7.3 min or less"]
    K --> L["More workflows completed; fewer workarounds"]
    L --> M["Stronger retention and competitive position"]
```

The upper path summarizes the evidence. The lower path is a **hypothesis**, not a proven causal outcome.

## Discovery themes and priorities

1. **Compliance workflow efficiency (focus):** The compliance step is slow, repetitive and where completion drops most. This is the Velocity pilot focus.
2. **Reliability and trust (supporting):** Crashes, offline gaps and failed uploads push drivers toward paper manifests and screenshots.
3. **Synchronization and visibility (supporting):** Delayed route changes and status updates lead to calls and side channels.
4. **Complexity and onboarding (later):** Feature density hides essential actions and slows new users.
5. **Routing accuracy (later):** Recommendations miss closures and local knowledge, prompting manual overrides.

## Problem hook

RouteLogic risks losing enterprise accounts because fleet coordinators, its heaviest daily users, spend nearly five times the benchmark on every compliance check, and half of the workflows they open stall at that step.

## Strategic bet and value proposition

**Bet:** If coordinators get a pre-filled compliance checklist they only review and attest, average compliance-check time will fall from 14.6 minutes to 7.3 minutes or less, and more workflows will complete the compliance step, within a 4-week pilot across 3 accounts.

**Value proposition:** RouteLogic Velocity gives fleet coordinators pre-filled compliance checks that take minutes instead of a quarter of an hour, while keeping the complete, audit-ready records enterprises depend on.

## Metrics

| Type | Metric | Baseline | Target (hypothesis) |
|---|---|---|---|
| Primary | Average compliance-check time | 14.6 min | 7.3 min or less |
| Supporting | Compliance-step completion (% of opened workflows) | 48% | Increase |
| North star | Coordinator workaround time per day | To be measured per role | Decrease |
| Guardrail | Manager Compliance CSAT | 3.9/5 | 3.9/5 or higher |
| Guardrail | Compliance record completeness | — | No decline |

**Caveats:** The 31 minutes a day of workaround time is not yet confirmed as coordinator-specific. All targets are hypotheses, not results.

## Sources

- [Problem Hook & Value Proposition](problem-hook.md)
- [AI Synthesis, Product Health & Insights Summary](../02-discovery/ai-synthesis.md)
- [Hypothesis & Metrics](../03-analytics/hypothesis-and-metrics.md)
