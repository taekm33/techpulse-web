---
title: "Claude Opus 5.6 and Sonnet 5.6: Same Prices, a New Free Default, and a Pretraining Block That Drew Fire"
summary: "Anthropic released Claude Opus 5.6 and Sonnet 5.6 on December 21. API prices are unchanged, Sonnet 5.6 is now the default on the free claude.ai plan, and Opus 5.6 alone ships with a classifier that blocks LLM pretraining research. Paid plans get up to 2x usage until January 3 at 4 p.m. PT. This analysis of public documents covers what changed, the API settings that now return errors, and what is still unconfirmed."
category: "ai-news"
date: "2026-12-23"
readingTime: 7
tags: ["Anthropic", "Claude", "Claude Opus 5.6", "Claude Sonnet 5.6", "AI models", "AI safety"]
---

<div class="article-tldr">
On <strong>Monday, December 21</strong>, Anthropic shipped <strong>Claude Opus 5.6</strong> and <strong>Claude Sonnet 5.6</strong>. Per <a href="https://www.anthropic.com/news/claude-opus-5-6" target="_blank" rel="noopener">Anthropic's announcement</a>, Opus 5.6 costs $4/$20 per million input/output tokens and Sonnet 5.6 costs $2/$10, matching the previous generation. Sonnet 5.6 replaces the default on the free plan. Opus 5.6 adds a classifier that blocks help with pretraining large language models and reroutes those requests to Opus 5.5.
</div>

This piece is an analysis of Anthropic's announcement, developer documentation, safety posts and press coverage. We did not run the models or benchmark them ourselves.

## Who should care

- **Free claude.ai users** get Sonnet 5.6 automatically.
- **Pro, Max, Ultra, Team and seat-based Enterprise subscribers** get both models and up to double usage through the holidays. The one-time banked usage-limit reset offered at launch <strong>expired on December 24 at 11:59 p.m. PT</strong> (updated 2026-12-28).
- **API developers** pay the same per-token rates, but several request settings that worked on older models now return HTTP 400. Swapping only the model string can break production calls.
- **Teams building or researching foundation models** may see Opus 5.6 decline work on pretraining data, tokenizers, architectures, optimizers and scaling.

## What Anthropic has confirmed

<div class="article-stats">
<strong>Released</strong> December 21, 2026<br/>
<strong>Model IDs</strong> claude-opus-5-6, claude-sonnet-5-6<br/>
<strong>Opus 5.6</strong> $4 input / $20 output per million tokens (unchanged)<br/>
<strong>Sonnet 5.6</strong> $2 input / $10 output (same as Sonnet 5.5)<br/>
<strong>Opus 5.6 fast mode</strong> up to 2.5x faster at $8 / $40; Google Cloud only for now<br/>
<strong>Where</strong> Claude apps (all paid plans; Sonnet 5.6 on Free), Claude API, AWS, Google Cloud, Microsoft Foundry
</div>

Anthropic describes Opus 5.6 as more conscientious than Opus 5.5: it reads sources more closely and checks its own work more often. The company highlights coding, healthcare and legal work, plus visual and spatial tasks such as dense charts, front-end builds and 3D models. <a href="https://www.cnbc.com/2026/12/21/anthropic-claude-opus-sonnet-5-6-models.html" target="_blank" rel="noopener">CNBC</a> reported that Anthropic pitches Sonnet 5.6 as better at repetitive work like checking spreadsheets and inboxes.

| Vendor-reported benchmark | Opus 5.6 | Sonnet 5.6 | GPT-6.3 Astra | Gemini 4 Neon |
|---|---|---|---|---|
| FrontierCode 2.0 | 57.6% | 52.1% | 44.1% | 46.2% |
| Terminal-Bench 4.1 | 73.0% | 67.9% | 67.3% | 65.2% |
| AA Intelligence Index v5.1 | 65 | 59 | 61 | 59 |

These are Anthropic's figures, some footnoted as internal runs. They are not an independent ranking. The customer quotes on the launch page are also company-selected: one security customer said Opus 5.6 found 75.4% of known vulnerabilities versus 46% for Opus 5.5, while noting more false positives.

Alongside the models, Anthropic is rolling both into **Claude Duet**, its proactive agent, and launched **Claude 3D Builds**, an artifact type that turns a text description into a 3D model you can refine and export for printing. The launch post does not say which plans get 3D Builds.

## The pretraining block, and the backlash

Three days before launch, Anthropic co-founder Sam McCandlish announced in a post titled <a href="https://www.anthropic.com/news/expanding-safeguards-ai-research" target="_blank" rel="noopener">"Expanding our safeguards on AI research"</a> that the next model would refuse help with pretraining. He acknowledged the approach would be unpopular and had already frustrated some customers, but argued it reduces the risk of accelerating AI development without safeguards.

According to the launch post, the classifier applies only to Opus 5.6, not Sonnet 5.6, and triggers in under 0.1% of sessions. Blocked requests go to Opus 5.5 with a notice. Anthropic says general coding, traditional ML, fine-tuning, unrelated safety research, and RL or kernel work for standard accelerators are out of scope. It also says it will be overly cautious at first, so some harmless queries may be flagged.

Per CNBC, Elon Musk and Hugging Face CEO Clément Delangue criticized the move publicly; Musk argued such safeguards have had too large a "blast radius" in the past. Musk runs a competing AI company, which is worth weighing.

Both models also carry biology, cryptanalysis and cyber classifiers. Blocked biology requests fall back to Opus 5 (from Opus 5.6) or Sonnet 5.5 (from Sonnet 5.6); this is the first Sonnet model with the biology safeguards. Security professionals can apply to the <a href="https://www.anthropic.com/news/cyber-verification-program" target="_blank" rel="noopener">Cyber Verification Program</a>, and life-science researchers can have their organization apply to the <a href="https://www.anthropic.com/news/life-sciences-verification-program" target="_blank" rel="noopener">Life Sciences Verification Program</a>.

## API changes that can break existing code

The <a href="https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide" target="_blank" rel="noopener">Sonnet 5.6 migration guide</a> lists requests that now fail with a 400 <code>invalid_request_error</code>:

- <code>thinking.type</code> set to <code>disabled</code>, <code>enabled</code> with <code>budget_tokens</code>, or <code>between_tools</code>. Use <code>adaptive</code> (or omit it) and steer depth with <code>output_config.effort</code>, whose default drops to <code>medium</code>.
- <code>temperature</code>, <code>top_p</code> or <code>top_k</code>; on API version 2026-10-21 even default values are rejected.
- <code>tool_choice</code> of <code>any</code> or <code>tool</code>, and assistant-message prefill.

Flat pricing does not guarantee a flat bill. The guide says Sonnet 5.6 uses about 30% more tokens than Sonnet 4.6 for the same text, so teams jumping from 4.6 should measure real spend. Automatic rerouting of refused requests requires opting in, as described in the <a href="https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/fallback-models" target="_blank" rel="noopener">fallback models reference</a>.

## Plan details and regional limits

- **Holiday usage**: up to 2x on eligible paid plans from December 21 until **January 3 at 4 p.m. PT**, applied automatically to accounts created before December 21 at 10 a.m. PT.
- **Guest passes**: eligible Max (one) and Ultra (two) subscribers of 31+ days who pay on the web get extra passes. Not available in the EU, the UK and some other countries, which Anthropic does not list.
- **Cloud regions**: the launch post names AWS, Google Cloud and Microsoft Foundry but does not list regions. Region-by-region availability is unconfirmed here.

## Unconfirmed or forward-looking

- Context window and maximum output for either model: no numbers in the launch post or migration guide.
- When fast mode reaches the native Claude API: Anthropic says only "coming soon."
- Whether pretraining-classifier false positives actually fall: a stated goal, not a result.
- CNBC reported that OpenAI announced GPT-6.2 Cyber and a restricted GPT-Ada program the same day. The framing that release cycles are shortening comes from outlets such as <a href="https://www.tokenpost.com/news/technology/80359" target="_blank" rel="noopener">TokenPost</a>.

<div class="article-callout tip">
<strong>What you can do now</strong><br/>
1. <strong>Schedule heavy work inside the 2x window</strong>: the banked reset expired December 24, 11:59 p.m. PT (updated 2026-12-28). What remains is up to double usage until January 3 at 4 p.m. PT, so run limit-heavy jobs before then.<br/>
2. <strong>Grep before you switch</strong>: search your codebase for thinking budgets, temperature/top_p/top_k, forced tool_choice and prefill. Fix them in staging before changing the model ID.<br/>
3. <strong>Measure cost on real traffic</strong>: replay a sample of requests on the old and new model and compare token counts at low, medium and high effort.<br/>
4. <strong>Model-research teams</strong>: log which model actually answered (the reroute shows a notice) and keep a separate path for pretraining work.<br/>
5. <strong>Validate on your own tasks</strong>: treat the benchmark table as a vendor claim and compare outputs on a handful of your routine jobs before changing defaults.
</div>

## Limitations

This article reflects public documents as of December 23; on December 28 we reopened the announcement and updated the expired banked-reset advice. We did not run the models, so output quality, latency and false-positive rates are not assessed. The models overview page in the developer docs did not yet show 5.6 entries when checked. The migration guide is written for Sonnet 5.6; beyond always-on thinking, we did not confirm that every restriction applies identically to Opus 5.6.

<p><em>Last verified 2026-12-28.</em></p>

<div class="article-callout info">
<strong>Sources (primary vs. press/analysis)</strong><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.anthropic.com/news/claude-opus-5-6" target="_blank" rel="noopener">Anthropic — Introducing Claude Opus 5.6 and Claude Sonnet 5.6 (2026-12-21)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.anthropic.com/news/expanding-safeguards-ai-research" target="_blank" rel="noopener">Anthropic — Expanding our safeguards on AI research (2026-12-18)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card" target="_blank" rel="noopener">Anthropic — Claude Opus 5.6 and Sonnet 5.6 system card</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide" target="_blank" rel="noopener">Claude Docs — Sonnet 5.6 migration guide</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/fallback-models" target="_blank" rel="noopener">Claude Docs — Fallback models</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.anthropic.com/news/cyber-verification-program" target="_blank" rel="noopener">Anthropic — Cyber Verification Program</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.anthropic.com/news/life-sciences-verification-program" target="_blank" rel="noopener">Anthropic — Life Sciences Verification Program</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.cnbc.com/2026/12/21/anthropic-claude-opus-sonnet-5-6-models.html" target="_blank" rel="noopener">CNBC — Anthropic and OpenAI announce new models as safety debate intensifies</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.tokenpost.com/news/technology/80359" target="_blank" rel="noopener">TokenPost — OpenAI and Anthropic Introduce New AI Models as Release Cycles Shorten</a>
</div>

<div class="article-keypoints">
<ul>
<li>Opus 5.6 ($4/$20) and Sonnet 5.6 ($2/$10) launched at unchanged API prices</li>
<li>Sonnet 5.6 is the new default on the free claude.ai plan</li>
<li>Only Opus 5.6 blocks LLM pretraining help, a policy critics say reaches too far</li>
<li>Disabling thinking, setting temperature and forced tool choice now return 400 errors</li>
<li>Benchmarks are vendor-reported; context window and regional details remain unconfirmed</li>
</ul>
</div>
