# Persona PRD & Prototype Sprint

> **Module 4 · Lab 2.** Repo file `04-roadmap/prd-and-prototype.md` — part of your submission.
> It deepens the top feature from `roadmap-prd-prototype.md` and feeds the **Roadmap, PRD & Prototype** slide of your Module 6 deck.

## Feature in scope

- **Feature:** B1 One-Click Compliance Checklist
- **User:** Fleet coordinator completing daily dispatch and compliance checks.
- **Core goal:** Complete required compliance checks quickly and accurately, then continue the dispatch workflow with confidence that the record was saved.
- **Moment of misery:** Compliance logging takes an average of 14.6 minutes, contributes to workflow abandonment, and drives manual workarounds.
- **Primary metric:** Average compliance-check completion time; current baseline 14.6 minutes, proposed pilot target 7.3 minutes or less.
- **Guardrails:** Manager Compliance CSAT remains at or above 3.9/5; compliance record completeness does not decline.
- **Constraints:** Two engineers, one designer, one CS lead; four-week pilot across three accounts.
- **Prototype revision:** The mobile-first demo asks whether there is an issue. An all-clear check skips issue details; reporting an issue requires at least one reason, notes and a photo. Validate actual compliance and evidence requirements with stakeholders before a real pilot or release.

## MoSCoW scope

### MUST HAVE · Required for a safe, usable core flow

- **Open the checklist from the coordinator's existing compliance workflow** → reach the task without searching through unrelated modules.
- **Pre-fill available, trusted information from existing records** → reduce repetitive typing and time spent on the check.
- **Show only relevant required fields** → an all-clear check skips issue details; reported issues require at least one reason, notes and photo evidence in the demo.
- **Review and correct pre-filled values before submission** → prevent incorrect source data from becoming an inaccurate compliance record.
- **Validate required information before accepting submission** → stop incomplete records while explaining what needs attention.
- **Save a complete submitted record and confirm success only after it is saved** → coordinators can trust the check is recorded and move on.
- **If submission fails, preserve entered work and show a clear retry path without creating duplicate records** → avoid repeating the check because of uncertain status.

### SHOULD HAVE · Valuable for the pilot if core flow is secure

- **Show which values were pre-filled and which require coordinator confirmation** → make review faster and more intentional.
- **Capture pilot events for checklist start, successful submission, failure, and abandonment** → interpret completion-time changes alongside workflow completion.
- **Provide a concise confirmation summary with the saved record reference** → help coordinators resolve uncertainty and support follow-up.

### COULD HAVE · Polish or future enhancement

- Remember a coordinator's non-sensitive display preferences.
- Add optional inline explanations for less common compliance fields.
- Offer configurable layouts for account-specific workflows, after validating common patterns.

### WON'T HAVE NOW · Explicitly out of scope

- Automatically approve, sign off, or attest to compliance on a coordinator's behalf.
- Remove, bypass, or weaken actual compliance requirements, validation, or auditability; validate production evidence rules separately.
- Replace or redesign the wider coordinator dashboard or dispatch workflow.
- Add AI-generated daily reports, predictive ETAs, driver notifications, shift handoffs, or manager analytics.
- Support new offline compliance submission or integrations beyond existing trusted data sources in this pilot.
- Build account-specific custom forms before the common pilot flow is validated.

## Pilot decision criteria

Run the pilot for four weeks across three accounts. Compare average compliance-check time and completion against a consistently defined pre-pilot baseline. The proposed success signal is average time trending toward 7.3 minutes or less with improved completion; do not scale if record completeness declines or Manager Compliance CSAT falls below 3.9/5. Treat results from three accounts as directional and validate with a broader rollout.

## Prototype and implementation notes

- **Finalized Must-Haves:** The seven core-flow requirements above, including validating required demo fields and confirming only after successful save.
- **Demoted from Must / scope rationale:** Pilot instrumentation and a saved-record summary are Should Haves; preferences and richer explanations are Could Haves. AI, broad redesign, new offline behavior, and custom account workflows are Won't Have Now because they add effort without directly removing the targeted compliance friction.
- **PRD detail made explicit:** Pre-filled values must remain reviewable and correctable; prefill must not equal automatic approval.
- **Prototype logic to validate:** Verify that users can distinguish a draft, a failed submission, and a successfully saved compliance record, and that retry does not duplicate records.
- **Prototype:** [Open the standalone checklist](compliance-prototype/compliance-checklist.html) in a browser; no installation is needed. It uses fictional data and in-memory state only; no real records are saved. To rebuild after source changes, run `cd 04-roadmap/compliance-prototype && npm install && npm run build:standalone`.

---

# PRD: One-Click Compliance Checklist

| | |
|---|---|
| **Title** | B1 One-Click Compliance Checklist (RouteLogic Velocity) |
| **Author** | Daniel Folkesson |
| **Status** | Draft |
| **Target** | High-Fidelity Prototype |

Targets marked *proposed* are hypotheses to validate, not measured results.

## 1. The big picture

### Vision

Let a fleet coordinator finish a required compliance check in minutes, not 14.6, without weakening the record managers rely on.

### Press release

**RouteLogic makes compliance checks fast enough to finish.** Coordinators review a mobile-friendly, pre-filled checklist and choose whether there is an issue. An all-clear check skips issue details; a reported issue requires reasons, notes and a photo in the demo. A check is confirmed only once it is saved in the demo.

Compliance logging is where coordinators now lose the most time: 14.6 minutes against a 3-minute benchmark. Only 48% of workflows reach a logged compliance check, and coordinators rate the experience 2.2/5 despite 77% using the checklist daily. The new checklist targets that bottleneck so coordinators can finish and move on, rather than falling back on workarounds.

### Success metrics

| | Metric | Baseline | Target |
|---|---|---|---|
| **Primary** | Average compliance-check completion time | 14.6 min | 7.3 min or less (*proposed*) |
| **Guardrail** | Compliance record completeness | Pre-pilot baseline | No decline |
| **Guardrail** | Manager Compliance CSAT | 3.9/5 | At or above 3.9/5 |

Supporting signal: compliance-step completion, currently 48%.

## 2. The details

### User stories

**1. Fast review.** As a fleet coordinator, I want known compliance data pre-filled so that I only confirm or correct it instead of retyping.
- Known fields appear pre-filled and are marked as pre-filled.
- I can edit any pre-filled value before submitting.
- Fields with no known value are empty and visibly required.

**2. Trusted completion.** As a fleet coordinator, I want required fields checked before submission so that I don't submit a check that is later rejected or must be redone.
- Submission is blocked while any applicable required field is missing. In the demo, an issue requires at least one reason, notes and a photo; all-clear requires none of these.
- Each problem is listed with a link to the affected field.
- No record is marked submitted until validation passes.

**3. Certainty it was recorded.** As a fleet coordinator, I want clear confirmation, or a clear failure with my work preserved, so that I never wonder whether the check was recorded.
- Success is shown only after the record is saved, with a record reference.
- On failure, my entries remain and I can retry.
- Retrying never creates a duplicate record.

### Screens to build

**Screen 1: Entry point (Compliance Checklist start)**
- Page title and the stop, vehicle or shift being checked
- Status badge: Not started / Draft
- Summary of pre-filled details and checklist status
- Primary button: Start checklist
- Link: Cancel and return to dispatch

**Screen 2: Feature core (Pre-filled checklist review)**
- Form with pre-filled fields, each tagged "Pre-filled" or "Needs input"
- Explicit all-clear / issue choice; for an issue, a multi-select reason list, notes and required photo capture
- Inline validation messages and a summary of outstanding items
- Progress counter, for example "9 of 12 required fields complete"
- Primary button: Submit check (disabled until valid)
- Secondary: Save draft; Cancel

**Screen 3: Success/confirmation**
- Success banner stating the check is saved
- Record reference and submission time
- Short summary of what was submitted, including corrected values
- Primary button: Return to dispatch
- Failure variant: error banner, preserved entries, Retry button

### Functional requirements

1. The checklist opens from the coordinator's existing compliance workflow in one action.
2. Every field with a known source value is pre-filled; no field is filled with an inferred or guessed value.
3. Every pre-filled field is visibly labelled and editable.
4. Submit stays disabled while any applicable required field is missing and lists every missing item. All-clear skips issue details; an issue requires at least one reason, notes and a photo in the demo.
5. Success is displayed only after the record is saved, and shows a record reference.
6. On a failed save, 100% of entered data is preserved and a Retry action is available.
7. Retrying or double-clicking Submit creates exactly one record.
8. A coordinator can reach a confirmed submission using no more than three screens.

### Smart behaviors

| Situation | Outcome |
|---|---|
| A field has a known value from existing records | Pre-fill it and label it "Pre-filled". |
| A field has no known value | Leave it empty and mark it "Needs input". |
| Coordinator edits a pre-filled value | Keep the edit and mark the field as corrected. |
| Required field is missing | Disable Submit and list what is outstanding. |
| Coordinator selects all-clear | Hide issue-only fields and omit their data from the submitted summary. |
| Coordinator reports an issue | Require at least one reason, notes and a photo; allow multiple reasons. |
| Coordinator taps the photo control | Request the phone camera where supported; otherwise allow the browser's image chooser. |
| All required items are complete | Enable Submit. |
| Save succeeds | Show confirmation and a record reference. |
| Save fails | Keep entries, show an error, and offer Retry. |
| Submit is clicked twice | Process one submission; ignore the repeat. |
| Coordinator leaves with unsaved changes | Warn before discarding. |

### Technical constraints (what not to build)

- No external APIs: use local mock data only.
- No login or authentication flow.
- React `useState` only: no backend, database, or persistent storage.
- No offline behavior, AI services, or integrations.
- Simulate save success and failure with a toggle for prototype testing.

## 3. The logistics

### Features out

- Automatic approval, sign-off, or attestation on the coordinator's behalf
- Removing, bypassing, or weakening actual compliance requirements or validation
- Redesign of the wider coordinator dashboard or dispatch workflow
- AI daily reports, predictive ETAs, driver notifications, shift handoff, or manager analytics
- New offline submission or integrations beyond existing trusted sources
- Account-specific custom forms

### Edge cases

| Unhappy path | Expected behavior |
|---|---|
| Source data is stale or wrong | Coordinator can correct it; corrections are visible in the confirmation summary. |
| Issue photo is absent, removed or capture is cancelled | Preserve the form and block issue submission until a photo is attached. |
| Coordinator changes an issue to all-clear | Hide issue details and exclude them from the submitted record; switching back before submission restores the draft details. |
| Save fails or times out | Entries are preserved; retry is offered; no "saved" message is shown. |
| Duplicate submission | A single record results. |
| Browser refresh mid-check | Prototype may lose data; warn before leaving. |
| **Safety guard:** a value cannot be verified | Never invent it; leave it blank and require coordinator input. The system never marks a check compliant on its own. |

### Decision log

1. **Prefill, but never auto-attest.** The coordinator remains accountable. This protects record completeness and Manager Compliance CSAT even though it adds a review step.
2. **Focus on one flow, not the dashboard.** Compliance logging is the largest time gap (14.6 vs 3 minutes), and the four-week pilot with two engineers cannot also support a redesign or neighbouring workflows.
3. **Conditional evidence in the demo only.** Require a photo for a reported issue, but not for all-clear. Confirm actual evidence requirements with compliance stakeholders before deployment; the prototype does not establish regulatory obligations.

### Evals

| Target | Measure | Pass threshold (*proposed*) |
|---|---|---|
| Time-on-task | Prototype test: time to complete and confirm a check | At or below the 3-minute benchmark; production target remains 7.3 minutes or less |
| Prefill accuracy | Share of pre-filled fields accepted without correction | At least 95% |
| Safety triggers | Records confirmed with missing required data, or auto-attested | 0; 100% of incomplete submissions blocked |
