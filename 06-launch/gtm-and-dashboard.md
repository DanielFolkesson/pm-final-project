# GTM Strategy & Success Dashboard

> **Module 6 · ★ Deliverable 6.** Repo file `06-launch/gtm-and-dashboard.md` — part of your submission.
> It becomes the **GTM Strategy & Success Dashboard** slide of your Module 6 final deck.

## Go-to-market summary

**Feature:** One-Click Compliance Checklist. **Audience:** fleet coordinators who complete compliance checks at the three pilot accounts, with fleet and compliance managers as secondary stakeholders.

**Evidence and status:** Module 3 identified a 14.6-minute average compliance check against a 3-minute benchmark, 48% compliance-step completion, and coordinator Compliance CSAT of 2.2/5. The Module 5 plan is a **proposed phased rollout**; no pilot results or ship decision are recorded yet. The current checklist is a **prototype**, not a released product; a pilot launch depends on readiness checks and validation of real compliance requirements.

### Goal and launch size

- **Primary GTM goal: awareness.** Coordinators need to know the faster checklist exists and where to find it. Trying it is an important next step, measured separately as engagement; awareness alone does not prove they are hooked.
- **Tier M: targeted launch.** Reach coordinators at three pilot accounts through existing product and customer-success channels. Faster, more complete checks could reduce complexity-related churn risk, but the revenue impact is not yet measured. Without communication, coordinators may miss the new flow and continue existing workarounds.
- **Launch or release?** Plan a targeted **launch**, not just a silent release: the workflow change needs explanation and support. Do not describe it as shipped until a production pilot is actually available.

### Channels and assets

| Channel | Type | Audience and purpose | Asset |
|---|---|---|---|
| In-app first-run message | Owned | Reach eligible coordinators while they are doing daily work; point directly to the checklist when the pilot feature is available. | Short message explaining the benefit and a link to the checklist. |
| CS-led pilot kickoff and follow-up | Owned | Reach coordinators and managers at each pilot account, answer questions and gather feedback. | Brief kickoff email or meeting, plus a follow-up check-in. |
| Release notes and 60-second demo | Owned | Help account managers explain the change to enterprise stakeholders and coordinators. | Release note and a short demo; the current prototype can support the demo but is not a production feature. |

**Enablement:** Prepare a one-page “what changes for coordinators” brief, a CS/Support FAQ covering issue reporting and evidence, and a short walkthrough for account managers. Validate actual evidence and compliance rules before describing them as production requirements.

### Ownership and resources

| Activity | Proposed individual owner | Responsibility |
|---|---|---|
| GTM plan, metrics and launch decision | Daniel Folkesson (PM) | Coordinate readiness and review the dashboard. |
| Pilot-account outreach, FAQ and feedback | CS lead — **name to be assigned** | Recruit the three accounts and support coordinators. |
| In-app message and demo | Designer — **name to be assigned** | Prepare the message and walkthrough with PM/CS input. |
| Feature readiness and measurement | Engineering lead — **name to be assigned** | Confirm pilot functionality, event instrumentation and access to data. |
| Compliance readiness | Accountable compliance reviewer — **name to be assigned** | Validate required fields, evidence and auditability before any live pilot. |

**Budget and gaps:** No paid media is planned; use existing team time and owned channels. No extra spend is assumed, but confirm video-recording/editing capacity, CS time and any tooling costs. The current prototype has no backend, persistent records or analytics; engineering must provide a production-ready pilot and measurement before launch. The 60-second video, in-app message and FAQ still need to be created.

### Timeline

The existing pilot window is **four weeks across three accounts**; the schedule below is proposed and starts only after the experiment and compliance readiness are reviewed.

1. **Phase 1 — Beta preparation (before pilot):** Confirm readiness; validate compliance requirements, recruit accounts, establish baselines, instrument events and prepare assets.
2. **Phase 2 — Launch moment (pilot week 1):** Begin the phased rollout with a limited coordinator group in the first account, run the CS kickoff, show the in-app message and share the demo and release note.
3. **Phase 3 — Post-launch (pilot weeks 2–4):** Expand in stages across the three accounts only after reviewing usage, completion time and guardrails; gather coordinator feedback and make a pilot decision at the end of week 4.

## Success dashboard

Targets below are **proposed**, not measured results. Record the eligible coordinator count and relevant pre-pilot baselines before launch; results from three accounts are directional.

| KPI | Baseline | Target | Measurement window |
|---|---|---|---|
| **Awareness: message reach** — unique eligible coordinators shown the in-app message / eligible coordinators | Not measured | At least 80% of eligible coordinators reached | First 2 pilot weeks |
| **Engagement: first use** — unique eligible coordinators who start the new checklist / eligible coordinators | Not measured | At least 50% start it | First 4 pilot weeks |
| **Product outcome: average completion time** — elapsed time from start to successful submission for completed coordinator checks | 14.6 min | 7.3 min or less | 4-week pilot; compare with the same baseline definition |

**Supporting signal:** Compliance-step completion is the share of opened workflows reaching a logged compliance check; improve from **48%** over the four-week pilot. Review it alongside completion time so a faster average cannot hide abandoned attempts.

**Guardrails:** Audit compliance record completeness against a pre-pilot baseline and allow **no decline**; Manager Compliance CSAT must remain at or above **3.9/5**. Compare over the pilot using consistent criteria and resolve any quality concern before scaling.

**Bad signal:** High message reach but few checklist starts suggests the message or access path is not working. Low completion despite faster completed checks may mean coordinators are abandoning difficult cases; investigate both alongside incomplete records.

**Post-launch decision:** **Iterate** if awareness is high but use is low: interview coordinators, check access and improve the message or workflow before increasing promotion. **Double down** on outreach and consider broader rollout only if usage and completion improve, time trends toward 7.3 minutes or less, and both guardrails hold. Pause or redesign if record completeness declines or Manager Compliance CSAT falls below 3.9/5. Low use alone is not evidence that more promotion is the right fix.

Sources: [Hypothesis & Metrics](../03-analytics/hypothesis-and-metrics.md), [PRD & Prototype](../04-roadmap/prd-and-prototype.md), and [Experimentation Plan](../05-experimentation/experimentation-plan.md).
