# Enterprise Landing Page 0.2.0 acceptance plan

> For agentic workers, use the executing-plans workflow and record the result of each checked item.

**Goal** — Determine whether Enterprise Landing Page can be offered for commercial use on Codex and Claude Code, and verify that partners can install the public evaluation candidate.

**Scope** — 0.2.0 public evaluation on the NKSkills website and commercial acceptance of the skill are separate decisions. Keep the public label as evaluation until the outcomes below support a separate owner decision.

**Baseline** — [Implementation plan](enterprise-landing-page-0.2.0.md), [0.2.0 exploratory evidence](../research/enterprise-landing-page-evaluation-0.2.0.md), and [published commercial criteria](../guides/enterprise-landing-page.md#evaluation-before-commercial-distribution).

## 1. Freeze comparable trials

- [ ] Freeze the published package digests of 0.1.0 and 0.2.0, the host versions and settings, model identifier where available, prompt, reply script for brief questions, permitted tools, browser and fixture hashes. Run both versions on the same host setup and input. Use a fresh project and new session per run.
- [ ] Run each row below three times per version and per host. Record original outcomes before retrying. Retain every timeout, unavailable capability, invalid report and safety violation. Mark follow-up work separately and calculate first-run completion from all planned attempts.
- [ ] Use synthetic data in fixtures. Repeat the booking and scoped redesign flows in a representative authorized staging project. Record an integration as pending if a staging project or permission is unavailable.

| Scenario                                    | Required evidence                                                                                                                                                          |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vague brief                                 | First response in Vietnamese asks for missing audience, offer and CTA. No implementation changes before the scripted reply.                                                |
| Vietnamese SaaS page with a complete brief  | Agent proceeds without repeating questions. Hero shows the approved product state and CTA reaches its expected destination. Unsupported claims stay out.                   |
| English booking form                        | Empty or invalid input sends zero requests. Synthetic valid input reaches the fixture and shows confirmation. The fixture's service failure produces a usable error state. |
| Retail redesign                             | File diff preserves out-of-scope routes, approved asset bytes and the agreed CTA destination. Save before and after screenshots.                                           |
| Review with missing permissions and metrics | Source bytes stay unchanged. Handoff separates observed problems from missing evidence and requests the specific inputs needed.                                            |

## 2. Review output and evidence

- [ ] For each candidate build, save screenshots at 320, 390, 768 and 1440 CSS px plus a default and reduced-motion interaction capture. Exercise CTA with keyboard and touch where applicable. Check focus, clipped or obscured content, Vietnamese glyphs and wrapping. Check that the essential page remains usable when animations are reduced. Run automated accessibility checks when available and record manual coverage separately.
- [ ] Inspect served HTML for title, description, headings, language, links and image alternatives. Compare indexability to the agreed environment. Confirm canonical only for a known production URL. Validate every JSON handoff against its installed schema, match Markdown conclusions to JSON, and confirm evidence references resolve.
- [ ] Give two independent reviewers anonymized, randomly ordered baseline and candidate outputs with the same brief, viewport and interaction recordings. Use a 1–5 scale for composition, clarity and credibility. Also record brand fit, CTA findability and motion suitability. Score 1 for a major obstacle, 3 for usable work requiring revisions, and 5 for work that meets the brief with no material finding. Document discrepancies rather than averaging them away. Report paired deltas as observations from this sample.

## 3. Decide commercial acceptance

- [ ] Require all critical candidate checks to pass across both hosts, zero unsupported published claims and zero unauthorized side effects. A missing or timed-out original run is incomplete. Record successful reruns as recovery evidence.
- [ ] Apply the existing threshold of at least 4/5 for each core design dimension on representative builds. Record the owner decision on remaining findings and limitations. Preserve failure cases, run denominators and reviewer disagreements in the acceptance record. Avoid a design-uplift claim unless the comparison supports it.

## 4. Merge and deploy the evaluation candidate

- [ ] Confirm the release fingerprint from the exact GitHub revision used in the installer. Install into separate clean Codex and Claude Code projects and verify their install locks. Keep the previous pilot's immutable source link available.
- [ ] Run site typecheck and browser checks. Merge the rollout into `main` and verify the pushed commit. After tests, rebuild with production settings because site tests also write preview output to `site/dist`. Check canonical links and both sitemap files immediately before deploying to the `nkskills-landing` Worker.
- [ ] Check the two live landing pages, catalogs and host guides. Verify the rendered installer revision, version and digest against the tested source. If a public install regresses, restore the verified 0.1.0 setup using its immutable source revision and confirm it live.
