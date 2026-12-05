---
title: "Google Releases MedGemma 2: Gemma 4-Based Open Health Model Adds FHIR Queries and Clinical Tool Calling"
summary: "Google released MedGemma 2 on December 3, 2026, an open model for health AI developers built on Gemma 4. It ships as a 26B mixture-of-experts model for servers and an E4B model for phones and laptops, and adds native tool calling for EHR lookups over FHIR, clinical score calculation and guideline citations. Weights are on Hugging Face behind the HAI-DEF terms, and Google says outputs are not meant to directly drive diagnosis or treatment. This public-source analysis separates confirmed facts from Google's own benchmarks and lists what builders should check first."
category: "ai-news"
date: "2026-12-05"
readingTime: 6
tags: ["Google", "MedGemma 2", "Gemma 4", "Healthcare AI", "Open Models", "FHIR", "On-device AI"]
---

<div class="article-tldr">
On <strong>December 3, 2026</strong>, Google released <strong>MedGemma 2</strong>, which its <a href="https://blog.google/innovation-and-ai/technology/health/medgemma-2/" target="_blank" rel="noopener">announcement</a> calls its most advanced open model for health AI developers. It is built on Gemma 4 and comes in two sizes: a <strong>26B mixture-of-experts</strong> model that activates roughly 4B parameters per token, and an <strong>E4B</strong> model tuned for phones, tablets and laptops that can run fully offline. The headline change is <strong>native tool calling</strong>: generating FHIR or SQL queries against health records, writing code for clinical scores, and citing guidelines or PubMed passages. Weights are on <a href="https://huggingface.co/collections/google/medgemma-2" target="_blank" rel="noopener">Hugging Face</a> once you accept the Health AI Developer Foundations (HAI-DEF) terms.
</div>

This is an analysis of public material: Google's product and research blog posts, the Hugging Face model card, Google's developer documentation and press coverage. We did not download or benchmark the model. Every score below is a figure Google published.

## Who should care

- **Health-system IT and informatics teams** that want an assistant able to pull values out of an EHR without sending patient records to an external API. Both sizes can be hosted on your own hardware.
- **Digital-health startups** building clinician-facing tools. MedGemma 2 is a base to adapt and validate, not a finished product, and that framing is in Google's own documentation.
- **Teams building for low-connectivity settings** such as rural clinics or field programs, where the E4B's offline operation matters.
- **Patients and consumers**: there is nothing here to install. This is developer infrastructure, and Google says outputs are not intended to directly inform diagnosis or treatment.

## What is confirmed

<div class="article-stats">
<strong>Released</strong> December 3, 2026<br/>
<strong>Base</strong> Gemma 4, further trained on an expanded body of clinical knowledge<br/>
<strong>26B MoE</strong> 25.2B total / 3.8B active parameters per the model card; for servers and local hosting<br/>
<strong>E4B</strong> on-device model for phones, tablets and laptops; runs offline<br/>
<strong>I/O</strong> text and vision in, text out; validated at 128K tokens per the model card<br/>
<strong>Where</strong> Hugging Face (gated), LiteRT-LM, llama.cpp, Ollama, Unsloth, MLX, and Google Cloud's Gemini platform<br/>
<strong>Terms</strong> HAI-DEF Terms of Use and Prohibited Use Policy
</div>

### From answering questions to calling tools

The <a href="https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/" target="_blank" rel="noopener">Google Research post</a> describes three agentic patterns that the first MedGemma did not support natively:

1. **Record retrieval.** The model writes FHIR or SQL queries to find the right values in an electronic health record.
2. **Clinical calculations.** Instead of doing arithmetic in its head, it writes Python for the scoring formula. Google says that code should run in a sandbox and be validated before deployment.
3. **Grounding.** It looks up hospital guidelines or PubMed passages and answers with the source attached.

Google frames all of this as clinician-supervised: tools built on MedGemma 2 can flag missing information or surface patient history, with a human making the decision.

### Google's numbers (self-reported, not independently verified)

The <a href="https://huggingface.co/google/medgemma-2-26B-A4B-it" target="_blank" rel="noopener">Hugging Face model card</a> compares the 26B model only against its own base, Gemma 4 26B. On MedAgentBench, an agentic EHR task suite, it posts an 86.3% success rate versus 81.3%. On MedCalc-Bench Verified it reaches 72.8% accuracy versus 66.2%. The widest gap is on Google's internal pathology multiple-choice set, PathMCQA: 68.0% versus 49.6%.

The E4B is compared against Gemma 4 E4B. Google Research reports a 56% relative gain on MedCalc-Bench and more than 2.5x the F1 score on AgentEHR SQL tasks. On MedQA (four options) the card lists 82.3% versus 74.0%.

Two caveats. None of the tables compare MedGemma 2 with other vendors' medical models or with large proprietary models, and several evaluations use internal Google datasets that outsiders cannot reproduce.

### Adoption so far

Google says the original MedGemma has been downloaded more than 10 million times, with over 1,000 derivative models. It cites Jacaranda Health in Tanzania, which fine-tuned MedGemma for a maternal-health service in local languages, and AIIMS New Delhi, which is working on outpatient triage and dermatology screening.

## Not yet confirmed

- **Independent results.** Every score above comes from Google. Whether the gains hold on a given hospital's data is unknown until third parties publish evaluations.
- **Exact specs.** Google's blog says the 26B model activates "only 4B" parameters; the model card table says 3.8B. The card also gives a maximum input of up to 256K tokens for the 26B in one place and says both sizes were validated at 128K in another. Treat 128K as the safe working limit until Google clarifies.
- **3D and other modalities.** The model card says evaluations on CT, MRI, whole-slide pathology and several other modalities are not included. Performance there is <strong>unverified</strong>.
- **Google Cloud pricing.** Google says Cloud customers can deploy through the Gemini platform, but we did not find a MedGemma 2-specific price list. Self-hosting costs GPU time rather than a model fee.

## What it means for US builders

- **HIPAA.** Because the weights run on your own infrastructure, you can design a deployment where protected health information never leaves your environment. That does not by itself make a product HIPAA-compliant; access controls, logging and any business associate agreements still apply. Whether a specific Google Cloud deployment path for MedGemma 2 is covered by a BAA is <strong>unconfirmed</strong>.
- **FDA.** Software that informs clinical decisions can fall under FDA oversight as a medical device, depending on its intended use. Google's announcement does not address US regulatory status, so that analysis is on the product team.
- **Language.** We found no list of supported languages in Google's announcement or model card. Non-English performance, including Spanish-language records common in US care settings, is <strong>unverified</strong>.
- **Cost in USD.** No download fee is mentioned in Google's material. Budget for hardware: Google's developer page says the 26B model fits on a single 80 GB-class GPU.

<div class="article-callout tip">
<strong>Practical next steps</strong><br/>
1. <strong>Start on a laptop.</strong> Pull the E4B through Ollama or LiteRT-LM and test it on de-identified sample notes before touching real PHI.<br/>
2. <strong>Exercise the tools.</strong> Point it at a FHIR sandbox (synthetic data works) and check whether the generated queries return the right resources. Run any generated calculation code only in a sandbox, as Google recommends.<br/>
3. <strong>Size the server.</strong> Check whether your existing GPUs meet the 80 GB guidance for the 26B before planning a pilot.<br/>
4. <strong>Read the terms early.</strong> The <a href="https://developers.google.com/health-ai-developer-foundations/terms" target="_blank" rel="noopener">HAI-DEF Terms of Use</a> and prohibited-use policy govern what you can ship.<br/>
5. <strong>Keep a clinician in the loop.</strong> Treat outputs as preliminary and build review into the workflow; Google says HAI-DEF models should not be used without appropriate validation and adaptation.
</div>

## Limits of this analysis

This piece relies on Google's product blog and research blog, the Hugging Face model card and collection, Google's developer documentation, and coverage from The Neuron and NewsTap, all checked on December 5. We did not run the model, so we cannot speak to its speed, quality or reliability in practice. Benchmarks are Google's figures, and distribution channels and terms may change. Nothing here is medical or legal advice.

<p><em>Last verified 2026-12-05.</em></p>

<div class="article-callout info">
<strong>Sources (primary vs. press/analysis)</strong><br/>
· <span class="src-role">[Primary]</span> <a href="https://blog.google/innovation-and-ai/technology/health/medgemma-2/" target="_blank" rel="noopener">Google — Introducing MedGemma 2: our most advanced open model for healthcare (2026-12-03)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/" target="_blank" rel="noopener">Google Research — Introducing MedGemma 2 (2026-12-03)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://huggingface.co/google/medgemma-2-26B-A4B-it" target="_blank" rel="noopener">Hugging Face — google/medgemma-2-26B-A4B-it model card</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://huggingface.co/collections/google/medgemma-2" target="_blank" rel="noopener">Hugging Face — MedGemma 2 collection</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://developers.google.com/health-ai-developer-foundations/medgemma" target="_blank" rel="noopener">Google for Developers — MedGemma (HAI-DEF)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://developers.google.com/health-ai-developer-foundations/terms" target="_blank" rel="noopener">Health AI Developer Foundations Terms of Use</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-4-2026/" target="_blank" rel="noopener">The Neuron — Everything That Happened in AI Today (2026-12-04)</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.newstap.co.kr/news/articleView.html?idxno=339021" target="_blank" rel="noopener">NewsTap (Korean) — Google unveils healthcare open model MedGemma 2</a>
</div>

<div class="article-keypoints">
<ul>
<li>Google released MedGemma 2 on December 3, built on Gemma 4, in 26B MoE (server) and E4B (on-device, offline) sizes</li>
<li>New native tool calling: FHIR/SQL record queries, clinical-score code generation, guideline and PubMed grounding</li>
<li>Google-reported gains over Gemma 4, such as 86.3% vs 81.3% on MedAgentBench; no independent results yet</li>
<li>Gated download on Hugging Face under HAI-DEF terms; not intended to directly drive diagnosis or treatment</li>
<li>HIPAA design, FDA status, non-English performance and Google Cloud pricing are on the builder to confirm</li>
</ul>
</div>
