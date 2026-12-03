# Competitive Analysis & Journey Map

> **Module 2 · Lab 2 — ★ Deliverable 2.** This journey was refocused after Module 3 analytics identified coordinator compliance as the Velocity priority. The earlier discovery focused on drivers and proof of delivery.

## Persona and problem

- **Role:** Fleet coordinator responsible for dispatch and compliance checks.
- **Goal:** Complete a required compliance check quickly and accurately, then return to dispatch confident the record is saved.
- **Moment of misery:** Compliance logging takes an average of **14.6 minutes**, compared with a **3-minute benchmark**. Of opened workflows, **71%** reach route assignment and **48%** reach logged compliance.
- **Business context:** Coordinator Compliance CSAT is **2.2/5**; four of five accounts cite complexity as a churn reason. The impact of this feature on retention remains unproven.
- **Research limits:** The Module 2 interviews document driver and dispatcher workarounds, including paper, screenshots and calls, but do not establish which workarounds coordinators use specifically for compliance. No coordinator-specific observations, step timings or verbatim quotes are recorded.

## Current journey: what we know and need to learn

The overall time and funnel figures are measured, but the activity breakdown below is a **working hypothesis**, not an observed or timed journey. The data does not show which individual activity consumes the 14.6 minutes or why workflows drop off.

| Stage | Coordinator's job | Evidence / open question |
|---|---|---|
| 1. Begin dispatch | Progress through the workflow toward compliance. | 71% of opened workflows reach route assignment; observe how coordinators find and start the check. |
| 2. Complete the check | Enter the information needed for a compliance record. | Average check time is 14.6 minutes; observe which fields, lookups or other activities cause delays and whether information is re-entered. |
| 3. Resolve issues | Handle any problems discovered during inspection. | Validate which issues, notes and evidence are required, how often they occur, and how they are recorded. |
| 4. Submit and continue | Save a complete record and return to dispatch. | 48% of opened workflows reach logged compliance; investigate why some do not, and whether saving or handoff adds friction. |

## Future-state journey: One-Click Compliance Checklist

This is the **proposed prototype flow**, not an observed current workflow or a claim that the solution meets real compliance requirements.

```mermaid
flowchart LR
    A["1. Open checklist"] --> B["2. Review and correct pre-filled details"]
    B --> C{"Anything to report?"}
    C -->|"No"| D["3. Submit all-clear"]
    C -->|"Yes"| E["3. Select reasons, add notes and photo"]
    E --> F["Submit issue"]
    D --> G["4. Confirm and return to dispatch"]
    F --> G
```

| Stage | Proposed coordinator experience | Intended benefit to validate |
|---|---|---|
| 1. Open checklist | Start the check from the compliance workflow. | Reach the task without searching through unrelated modules. |
| 2. Review details | Review and correct known pre-filled values; select whether there is an issue. | Reduce unnecessary typing without assuming the check is compliant. |
| 3. Complete and submit | If all clear, skip issue details. If reporting an issue, select one or more reasons, add notes and a photo; submit when required demo fields are complete. | Avoid unnecessary steps while capturing information relevant to an issue. |
| 4. Confirm and continue | See a saved confirmation and summary, or a failure message with entries preserved for retry. | Know the result and continue without re-entering work. |

The prototype uses fictional data and saves only in memory. Its issue categories and photo rule are illustrative; actual fields, evidence obligations and auditability must be validated before a real pilot.

## Advantages over current work to validate

- **Less repetition:** Prefill known information rather than asking the coordinator to enter it again, if observation confirms that re-entry is a meaningful source of delay.
- **Relevant steps only:** Skip issue details for an all-clear check without weakening actual compliance requirements.
- **Clear outcome:** Show confirmation after a successful save, or preserve entries and offer retry on failure.

These are proposed benefits, not measured results. The pilot target is to reduce average check time toward **7.3 minutes or less**, improve completion and maintain record completeness and Manager Compliance CSAT of **3.9/5 or higher**.

## Research needed before rollout

Observe coordinators at the pilot accounts completing real checks, including all-clear and issue cases. Time each activity and record lookups, corrections, evidence capture, submission failures and any workarounds without assuming they occur. Validate requirements with compliance stakeholders, then use the findings to refine the journey and assess whether prefill addresses the actual bottleneck.

## Sources

- [Problem Hook & Value Proposition](../01-product-thinking/problem-hook.md)
- [AI Synthesis, Product Health & Insights Summary](ai-synthesis.md)
- [Hypothesis & Metrics](../03-analytics/hypothesis-and-metrics.md)
- [PRD & Prototype](../04-roadmap/prd-and-prototype.md)
