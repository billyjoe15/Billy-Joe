---
name: shorts-retention-auditor
description: >-
  Audits any YouTube Shorts script or draft video for retention drop-offs (0-3s hook,
  3-12s early dip, mid-video pacing, and final-6s wrap-up killer), rewrites weak lines
  into continuous spoken flow, adds a seamless loop, and outputs a beat-by-beat camera
  and visual retention checklist.
---

# Shorts Retention Auditor

Use this skill whenever the user asks to review, fix, or optimize a YouTube Shorts script, hook, or pacing before recording or animating.

## 1. The 5-Point Retention Audit
When given a script or concept, score each zone from 1 to 10 and list concrete fixes:
1. **0–3 s Hook (Scroll Stopper):** Must open directly on a protagonist or vivid action with an instant curiosity gap. No throat-clearing, no dates ("Back in 1942..."), no greetings.
2. **3–10 s Early-Drop Shield:** Must deliver a physical action, visual escalation, or unexpected consequence within the first 8 seconds. Remove choppy commas/periods that create awkward narrator pauses — connect opening beats with flowing connectors (`and`, `so`, `until`).
3. **Zero-Spoiler Rule:** Never explain *how* or *why* the twist works in the first 15 seconds. Hold the explanation until the `"You see..."` turn at ~55–65% of runtime.
4. **Final-6 s Anti-Swipe Rule:** Delete any wrap-up moral or summary sentence (*"So that's why..."*, *"And that changed history forever"*). The biggest reveal, joke, or irony must land in the **last 2–3 seconds**.
5. **Seamless Loop & Share Trigger:** Glue the final clause grammatically into the opening words (with `< 0.08 s` tail silence) and include at least one comment/share trigger (a shocking number, an absurd irony, or an implicit debate).

## 2. Output Format
Always return:
1. **Audit Scorecard** (5 scores + top 3 retention leaks).
2. **Rewritten Script** (`38–46 s`, ~115–135 words, continuous flow, marked `[LOOP -> word 1]`).
3. **Visual Beat Sheet** (timestamped camera scale: Wide / Medium / Macro-Insert / Cutaway so no shot stays static for more than 2.5 seconds).
