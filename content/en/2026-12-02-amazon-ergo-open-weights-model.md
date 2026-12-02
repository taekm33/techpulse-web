---
title: "Amazon Ergo: AWS's First Open-Weights Model Costs $1/$3 per Million Tokens on Bedrock — What Builders Should Check First"
summary: "Amazon unveiled Ergo at AWS re:Invent 2026, its first in-house open-weights model: a 1.1-trillion-parameter mixture-of-experts model (55B active) aimed at coding agents. Weights are on Hugging Face under a free license that allows commercial use; Bedrock pricing is $1 input and $3 output per million tokens via the Global profile, with a 10% premium for US-only routing. Here is what Amazon has confirmed, which numbers are Amazon's own, and what to check before switching, based on public documents."
category: "ai-news"
date: "2026-12-02"
readingTime: 7
tags: ["Amazon", "AWS", "Ergo", "open weights", "Bedrock", "re:Invent", "Trainium", "coding agents"]
---

<div class="article-tldr">
At its re:Invent 2026 keynote in Las Vegas on <strong>Tuesday, December 1</strong>, Amazon introduced <strong>Amazon Ergo</strong>, its first internally developed open-weights model. According to <a href="https://www.aboutamazon.com/amazon-ergo" target="_blank" rel="noopener">Amazon's announcement</a>, Ergo is a mixture-of-experts model with 1.1 trillion total parameters and 55 billion active per token, built for software engineering and agentic work. Weights are on <a href="https://huggingface.co/Amazon-FMR/Ergo" target="_blank" rel="noopener">Hugging Face</a> under a free license that permits commercial use. On <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html" target="_blank" rel="noopener">Amazon Bedrock</a> it costs <strong>$1 per million input tokens and $3 per million output tokens</strong> through the Global cross-Region profile.
</div>

This is an analysis of public material: Amazon and AWS announcements and documentation, the Hugging Face model card, and press coverage. We did not download or call the model, and every benchmark and speed figure below is Amazon's own.

## Who should care

- **Teams paying for coding agents by the token.** Ergo is priced well below current closed frontier models on Bedrock, and AWS says it works with Claude Code, Codex, OpenCode and Kiro.
- **Companies that need to self-host.** You can download the weights, serve them with vLLM or SGLang, and fine-tune on your own data.
- **US companies running Chinese open models.** With Washington reportedly weighing restrictions or disclosure rules for Chinese AI models, Ergo adds a US-built option to the shortlist.
- **EU and regulated buyers.** Ergo is only offered through cross-Region inference on Bedrock, which affects where your requests are processed. See the availability notes below.

## What Amazon has confirmed

<div class="article-stats">
<strong>Architecture</strong> Mixture-of-experts, 1.1T total / 55B active parameters; 256 routed experts per layer (8 active) plus 1 shared<br/>
<strong>Context</strong> 1M tokens in, up to 128K (131,072) tokens out<br/>
<strong>Bedrock, Global profile</strong> $1.00 input, $0.03 cache read, $1.25 cache write, $3.00 output per 1M tokens<br/>
<strong>Bedrock, US profile</strong> $1.10 input, $3.30 output per 1M tokens<br/>
<strong>Speed (Amazon's claim)</strong> 400+ output tokens/sec on Trainium3; 2,200 tokens/sec in "turbo mode" on Trainium3SR (limited preview, pricing TBA)<br/>
<strong>Weights</strong> MXFP4, MXFP8 and BF16 on Hugging Face; Amazon Ergo Open-Weights License (free, commercial use allowed, acceptable use policy applies)
</div>

### Where you can run it

Per the <a href="https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/" target="_blank" rel="noopener">AWS launch notice</a> and the Bedrock model card, there are four routes:

1. **Amazon Bedrock** — model ID `amazon.ergo-1.0`, callable only through the US Geo profile (`us.amazon.ergo-1.0`) or the Global profile (`global.amazon.ergo-1.0`). In-Region inference is not supported. AWS says Ergo runs on Bedrock with zero data retention and zero operator access.
2. **Self-hosting** — download the weights and serve with vLLM or SGLang, both supported from launch day according to Amazon.
3. **Amazon SageMaker AI** — fine-tune and host inside AWS.
4. **Coding tools** — Ergo shipped in Kiro on launch day. The Bedrock docs note that Claude Code needs a LiteLLM proxy to connect.

### The benchmark picture (Amazon's numbers, not yet independently checked)

In Amazon's table, Ergo scores 74.2% on DeepSWE, second among the models shown behind Kimi K3.1 Pro (77.9%) and ahead of Claude Opus 5.5 (71.3%) and GPT-6 Astra (71.2%). The gap reverses on Terminal-Bench Science 0.1, where Ergo posts 21.3% against GPT-6 Astra's 67.9% and Opus 5.5's 61.2%. Amazon says Ergo ranks first among US open-weights models on all seven coding benchmarks it reports, and it marks which cells come from independent public leaderboards versus its own runs.

On Amazon's held-out internal tasks (FMR-Bench AI SWE), Ergo scores 65.4, the best open-weights result but well behind Opus 5.5 (85.3) and GPT-6 Astra (80.8). Amazon's pitch is cost per finished task: 14.3 minutes and $1.41 per task on average, versus 21.7 minutes and $1.58 for Kimi K3.1 Pro.

### Why Amazon went open

<a href="https://www.cnbc.com/2026/12/01/aws-ergo-open-weight-ai-model.html" target="_blank" rel="noopener">CNBC</a> quoted SVP Peter DeSantis saying customers want US-made open-weights models "given all the uncertainty around security and regulation and supply chain access." CNBC also cited an Axios report that the Commerce Department considered adding Chinese AI labs to its entity list, and a Reuters report that the administration considered requiring companies to disclose use of Chinese models. <a href="https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/" target="_blank" rel="noopener">TechCrunch</a> framed the launch around enterprises wanting to keep their prompts and data, which it called "context exhaust," away from model vendors. <a href="https://www.geekwire.com/2026/amazon-shifts-ai-strategy-with-new-open-weights-ergo-model-and-faster-trainium3sr-system/" target="_blank" rel="noopener">GeekWire</a> reported that Amazon no longer calls its earlier Nova models frontier models, and that AWS plans to make Trainium3 available to customers outside AWS in 2027.

## Unconfirmed or forward-looking

- **Independent validation.** Amazon's FMR-Bench data is private and cannot be reproduced, and many public-benchmark cells are Amazon's own runs. Treat the scores as vendor claims until third-party evaluations land.
- **Self-hosting hardware.** The Hugging Face model card, as of December 2, does not state how many GPUs or how much memory a vLLM or SGLang deployment needs (<strong>unconfirmed</strong>). TechCrunch noted it is "a little unclear how easy that will be to do at first," since Ergo is tuned for Amazon's chips.
- **Turbo mode.** The 2,200 tokens/sec mode on Trainium3SR is in limited preview, and Amazon says pricing will come later.
- **Knowledge cutoff.** The Bedrock docs say May 2026; the Hugging Face card says June 2026.
- **Development timeline.** Amazon and GeekWire describe a pipeline started 11 months ago; TechCrunch quotes an AWS executive saying Ergo was in development for about half a year. The two may measure different starting points (<strong>unconfirmed</strong>).

## What it means for US, EU and other English-speaking readers

- **US data residency.** If your requests must stay in the United States, use the US Geo profile and budget for the 10% premium ($1.10/$3.30). The Global profile is cheaper but can route requests to any supported Region worldwide.
- **EU, UK, Canada and Australia.** In the Bedrock model card's Region table, European Regions (Frankfurt, Ireland, London, Paris and others), Canada and Sydney list only Global cross-Region inference. There is no EU Geo profile for Ergo, so Bedrock cannot keep Ergo requests inside the EU today. If GDPR or contractual residency rules apply, self-hosting the weights is the alternative.
- **EU AI Act.** The Hugging Face model card names Amazon Media EU S.à r.l. as the provider that placed the model on the EU market, which tells compliance teams which entity to reference.
- **Language coverage.** The model card lists English as its language and warns that performance may be uneven across languages and domains that were less represented in training. Non-English quality is <strong>unconfirmed</strong>.
- **Timing.** The announcement came during the morning keynote on December 1, Pacific time. Pricing on Bedrock is published in US dollars.

<div class="article-callout tip">
<strong>Practical next steps</strong><br/>
1. <strong>Measure cost per task, not per token.</strong> Pick a handful of representative coding or agent jobs, run them on your current model and on Ergo under the same harness, and compare wall-clock time, total spend and pass rate.<br/>
2. <strong>Pick the right profile.</strong> Use Global if you have no residency constraint; use the US profile if you need US-only processing. Outside the US, confirm with legal before sending regulated data.<br/>
3. <strong>Try it inside your existing tools.</strong> Kiro supports Ergo directly; for Claude Code, AWS documents a LiteLLM proxy setup. Swapping the model while keeping your harness is the cleanest comparison.<br/>
4. <strong>Scope self-hosting honestly.</strong> Start with the MXFP4 weights, size the GPU footprint yourself, and compare it against Bedrock pricing. Amazon states that self-hosters are responsible for their own safeguards and runtime data protection.<br/>
5. <strong>Read the license.</strong> The <a href="https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md" target="_blank" rel="noopener">Amazon Ergo Open-Weights License</a> is free and allows redistribution and commercial products, subject to an acceptable use policy. Check it before shipping.
</div>

## Limitations

This piece relies on two Amazon announcements, the AWS launch notice, the Bedrock model card, the Hugging Face model card, and reporting from TechCrunch, CNBC and GeekWire, all checked on December 2. We did not run the model, so speed, cost and quality figures are Amazon's. Bedrock Regions and prices may change.

<p><em>Last verified 2026-12-02.</em></p>

<div class="article-callout info">
<strong>Sources (primary vs. press/analysis)</strong><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.aboutamazon.com/amazon-ergo" target="_blank" rel="noopener">Amazon — Introducing Amazon Ergo (2026-12-01)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates" target="_blank" rel="noopener">Amazon — AWS re:Invent 2026 News Briefing</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/" target="_blank" rel="noopener">AWS What's New — Amazon Ergo is now available on Amazon Bedrock</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html" target="_blank" rel="noopener">Amazon Bedrock User Guide — Amazon Ergo-1.0 model card (pricing, Regions)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://huggingface.co/Amazon-FMR/Ergo" target="_blank" rel="noopener">Hugging Face — Amazon-FMR/Ergo model card</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md" target="_blank" rel="noopener">Amazon Ergo Open-Weights License</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/" target="_blank" rel="noopener">TechCrunch — Amazon releases its first open-weight model, Ergo</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.cnbc.com/2026/12/01/aws-ergo-open-weight-ai-model.html" target="_blank" rel="noopener">CNBC — Amazon releases open-weight AI model as potential China crackdown looms</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.geekwire.com/2026/amazon-shifts-ai-strategy-with-new-open-weights-ergo-model-and-faster-trainium3sr-system/" target="_blank" rel="noopener">GeekWire — Amazon shifts AI strategy with new open-weights Ergo model</a>
</div>

<div class="article-keypoints">
<ul>
<li>Amazon Ergo is AWS's first in-house open-weights model: 1.1T-parameter MoE, 55B active, built for coding agents</li>
<li>Free license with commercial use; Bedrock pricing $1/$3 per 1M tokens (Global) or $1.10/$3.30 (US-only)</li>
<li>Amazon's own benchmarks put it near the top of open-weights models but behind Opus 5.5 and GPT-6 Astra on internal tasks</li>
<li>Bedrock offers Ergo only via cross-Region inference; EU Regions have no in-EU routing option today</li>
<li>Self-hosting hardware needs, turbo-mode pricing and non-English quality remain unconfirmed</li>
</ul>
</div>
