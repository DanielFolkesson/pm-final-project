# Feature Roadmap, Module 4 · RouteLogic Velocity

**Team:** 2 engineers + 1 designer + 1 CS lead

## Strategic anchors

- **Persona:** Fleet coordinator, responsible for daily dispatch and compliance checks.
- **North-star outcome:** Reduce coordinator time spent on manual workarounds. The reported 31 minutes/day is not confirmed as coordinator-specific, so establish a role-specific baseline before setting a reduction target.
- **Primary success metric:** Reduce average compliance-check time from 14.6 minutes toward 7.3 minutes or less during the pilot.
- **Moment of misery:** Coordinators spend too long logging compliance checks, contributing to workflow abandonment and manual workarounds.
- **Guardrails:** Manager Compliance CSAT remains at or above 3.9/5; compliance record completeness does not decline.

## Effort vs. value scoring

Effort estimates are relative pilot estimates for this team, not engineering commitments. High value (4–5) with high effort (3–5) is a Major Project; low value (1–3) with low effort (1–2) is a Fill-In; low value with high effort is a Time Sinker.

| Feature | Value | Effort | Quadrant | Decision | Rationale |
|---|---:|---:|---|---|---|
| B1 One-Click Compliance Checklist | 5 | 3 | Major Project | Now: pilot | Directly targets the 14.6-minute bottleneck; validate prefill accuracy and record completeness with three accounts. |
| B2 Smart Daily Report Auto-Fill | 2 | 4 | Time Sinker | Cut | Reporting is slow, but this does not directly reduce compliance friction and adds AI validation work. |
| B3 Shift Handoff Wizard | 2 | 3 | Time Sinker | Cut | Addresses a separate workflow step rather than the primary compliance bottleneck. |
| B4 Mobile-First Coordinator Dashboard | 3 | 5 | Time Sinker | Cut | Broad redesign is too large for the pilot and does not guarantee faster compliance logging. |
| B5 Step Progress Indicator | 2 | 1 | Fill-In | Later | Low effort, but shows workflow position rather than removing compliance work. |
| B6 Driver Alert Notifications | 1 | 3 | Time Sinker | Cut | Route alerts do not address coordinator compliance friction. |
| B7 Contextual AI ETA Display | 1 | 3 | Time Sinker | Cut | Low adoption and unrelated to the compliance success metric. |
| B8 Fleet Analytics Manager View | 1 | 4 | Time Sinker | Cut | Serves managers rather than the coordinator's core friction. |
| B9 Compliance Audit Trail Export | 2 | 4 | Time Sinker | Cut | Supports audit retrieval but does not speed daily compliance entry; revisit if required by customers or regulation. |
| B10 In-App Coordinator Training | 2 | 2 | Fill-In | Later | May help users navigate, but leaves the underlying workflow friction intact. |

## Roadmap

### NOW · Pilot (4 weeks, 3 accounts)

- **B1 One-Click Compliance Checklist:** Build and test a narrowly scoped, pre-filled compliance form using existing data. Coordinators review and correct values before submitting. In the demo, an all-clear check skips issue details, while reporting an issue requires reasons, notes and a photo; validate actual evidence obligations before a real pilot.
- **Week 1:** Confirm baseline definitions, required compliance data, and success/guardrail instrumentation with the three accounts.
- **Weeks 2–3:** Design and implement the pilot flow; test field accuracy and record completeness with coordinators and the CS lead.
- **Week 4:** Run the pilot, compare average completion time and completion rate with baseline, collect coordinator feedback, and assess guardrails.
- **Pilot decision:** Continue toward GA only if average compliance-check time improves toward the proposed 7.3-minute target, workflow completion improves, and neither guardrail declines. Treat results from three accounts as directional and validate with a broader rollout.

### NEXT · GA release (weeks 5–8, contingent on pilot)

- Expand B1 to additional accounts if pilot results meet the decision criteria.
- Address validated usability and data-quality issues before broad release.
- Confirm operational support, monitoring, and customer communication with CS.

### LATER · Backlog

- **B5 Step Progress Indicator:** Reconsider if pilot feedback shows coordinators still lose track of dispatch workflow status; keep it small and subordinate to compliance improvements.
- **B10 In-App Coordinator Training:** Reconsider if onboarding or task recovery remains a material source of friction after simplifying the workflow.

### Cut list

- **B2 Smart Daily Report Auto-Fill:** Outside the compliance-focused bet; revisit only if reporting becomes a validated priority.
- **B3 Shift Handoff Wizard:** Separate workflow problem; deprioritized for this initiative.
- **B4 Mobile-First Coordinator Dashboard:** Broad, high-effort redesign without a direct enough link to the pilot metric.
- **B6 Driver Alert Notifications:** Driver coordination issue, not the coordinator compliance bottleneck.
- **B7 Contextual AI ETA Display:** Low adoption and unrelated to the initiative's primary metric.
- **B8 Fleet Analytics Manager View:** Sales-originated request for a different persona and outcome.
- **B9 Compliance Audit Trail Export:** Does not improve daily checklist completion; reconsider if Legal or customer requirements make it mandatory.

## PRD snippets

- **User:** Fleet coordinator completing daily compliance checks.
- **Need:** Complete required checks quickly while maintaining accurate, auditable records.
- **Pilot solution:** Pre-fill available known information in the checklist, make applicable required fields clear, and allow review/correction before submission. The mobile demo requires photo evidence only when reporting an issue; production evidence requirements remain to be confirmed.
- **Out of scope:** Automated approval, removal of required compliance fields, AI daily-report generation, and broad dashboard redesign.
- **Success:** Average compliance-check completion time trends toward 7.3 minutes or less, completion improves from the 48% baseline, and guardrails hold.
- **Open validation:** Confirm the exact timing start/end events, coordinator-specific workaround baseline, and account-level sample size before interpreting results.

## Wireframes / prototype

Create a clickable prototype of the pre-filled checklist and review/submit flow with the designer and pilot coordinators before implementation. Add the prototype link or screenshots here after they are available.

## Graphical roadmap

Open the [RouteLogic Velocity graphical roadmap](roadmap-visual.html) for a responsive, standalone HTML view of the phases, decision gate, success metrics, guardrails, and cut list.
