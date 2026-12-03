# Competitive Analysis & Journey Map

> **Module 2 · Lab 2 — ★ Deliverable 2.** Repo file `02-discovery/competitive-and-journey.md` — part of your submission.
> Do the lab in the **Module 2 · Exercise 2 Guide** (linked from the Module 2 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It becomes the **Competitive Analysis & Journey Map** slide of your Module 6 final deck. Builds on your `ai-synthesis.md` and your Module 1 `problem-hook.md`.

## Responses

- **Role, who are you solving for?:** A delivery driver executing routes and recording deliveries.
- **Goal, what is this user ultimately trying to achieve?:** Complete deliveries quickly and trust that proof of delivery is recorded.
- **Friction, the main barrier (moment of misery) stopping them:** A failed proof-of-delivery upload leaves the driver unsure whether completion was recorded, creating duplicate effort.
- **External tools the user is forced to use:** The synthesis identifies paper manifests, screenshots, phone calls, and external tools as general backups for system failures. It does not specify which are used after a proof-of-delivery failure.
- **The process, the 3–5 manual steps they take:** The documented sequence is an attempted upload, failure and uncertainty, then duplicate effort. The exact manual recovery steps are not specified.
- **Core frustration, where the process feels most "broken":** The driver cannot confidently move on without knowing whether proof reached the system.
- **The evidence, a quote or behavior from the research:** The synthesis reports failed proof-of-delivery uploads, manual backups, and calls used to compensate for system failures.
- **Journey map, a shareable link or the map file you committed:** The future-state map is below.

## Future-state journey: proof of delivery

**Strategy:** Make everyday work faster and dependable while preserving enterprise compliance and reporting. This map is a proposed experience, not a description of current functionality.

```mermaid
flowchart LR
    A["1. Open stop<br/>Find completion quickly"] --> B["2. Capture proof<br/>Attach proof to delivery"]
    B --> C["3. Submit<br/>Save and retry if upload fails"]
    C --> D["4. Confirm and continue<br/>See recorded status"]
    D --> E["Dispatcher sees synchronized status"]
```

1. **Open stop**
   - **User action:** Open the current stop → Find delivery completion quickly.
   - **Internal state:** See the next action → Feel focused.
   - **Pain point addressed:** Surface the common task → Reduce navigation.
2. **Capture proof**
   - **User action:** Attach proof to the delivery → Avoid separate records.
   - **Internal state:** See proof attached → Feel assured.
   - **Pain point addressed:** Keep proof with the delivery → Reduce manual backups.
3. **Submit**
   - **User action:** Submit proof; save failed uploads for retry → Avoid repeating work.
   - **Internal state:** See pending status → Understand proof is not yet recorded centrally.
   - **Pain point addressed:** Preserve failed uploads → Prevent lost effort.
4. **Confirm and continue**
   - **User action:** See recorded confirmation → Move to the next stop.
   - **Internal state:** Know proof reached the system → Trust completion.
   - **Pain point addressed:** Distinguish pending from recorded → Reduce uncertainty.

The proposed experience confirms recording only after the system accepts the proof. Pending or failed uploads remain visible for retry; once recorded, delivery status is synchronized with dispatchers.

## Advantages over manual workarounds

- **Integrated capture:** Keep proof with the delivery → Reduce paperwork and duplicate entry.
- **Clear status:** Show pending and recorded states → Reduce uncertainty and confirmation calls.
- **Shared visibility:** Synchronize delivery status → Reduce reliance on separate records.

These are benefits to validate, not measured results. Faster, more dependable workflows may improve trust and adoption and reduce retention risk; the effect on customer renewals and revenue remains a hypothesis.

## Sources

- [Problem Hook & Value Proposition](../01-product-thinking/problem-hook.md)
- [Strategic Discovery Map](../01-product-thinking/strategic-map.md)
- [AI Synthesis, Product Health & Insights Summary](ai-synthesis.md)
