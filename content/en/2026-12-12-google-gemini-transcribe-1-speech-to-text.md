---
title: "Google Ships Gemini Transcribe 1 and Transcribe Live 1: 8-Hour Files, About $0.19 per Audio Hour"
summary: "On December 10, Google released two speech-to-text models: Gemini Transcribe 1 for recorded audio and Gemini Transcribe Live 1 for streaming. They replace the Gemini 3.5 Transcribe models from August, accept up to 8 hours of audio per request, and cost less on the paid tier. Here is what the official docs confirm, which accuracy claims are Google's own, and how to decide whether to switch. Based on public sources only."
category: "ai-news"
date: "2026-12-12"
readingTime: 6
tags: ["Google", "Gemini", "Gemini Transcribe 1", "speech-to-text", "Gemini API", "voice agents", "YouTube captions"]
---

<div class="article-tldr">
Google announced <strong>Gemini Transcribe 1</strong> (recorded audio) and <strong>Gemini Transcribe Live 1</strong> (real-time streaming) on <strong>December 10, 2026</strong>. Per the <a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/" target="_blank" rel="noopener">Google announcement</a>, they succeed Gemini 3.5 Transcribe and are live today in the Gemini API and Google AI Studio. Transcribe 1 takes up to <strong>8 hours</strong> of audio in one request. On the <a href="https://aistudio.google.com/docs/pricing" target="_blank" rel="noopener">Gemini API pricing page</a>, its combined paid rate works out to roughly <strong>$0.0032 per minute</strong>, versus about $0.005 for 3.5 Transcribe.
</div>

This piece is an analysis of public material: Google's blog post, the Gemini API model pages and pricing table, and press coverage. We did not run either model or measure accuracy or latency. Accuracy figures below are Google's own or third-party rankings that Google chose to cite.

## The short version for builders

If you already call `gemini-3.5-transcribe`, the switch is mostly a model-string change and a lower bill, but you should re-check accuracy on your own audio before moving production traffic. If you build voice agents on Pipecat, LiveKit, Agora or Stream, Google says those frameworks are integrating Live 1. If you only use the Gemini app or YouTube, the change arrives without any setting to flip, according to Google and <a href="https://www.digitaltrends.com/home-theater/gooogles-new-transcription-ai-models-will-make-sure-gemini-hears-you-right-and-youtubes-captions-arent-a-mess/" target="_blank" rel="noopener">Digital Trends</a>.

## What the official docs confirm

| | Gemini Transcribe 1 | Gemini Transcribe Live 1 |
|---|---|---|
| Model ID | `gemini-transcribe-1` | `gemini-transcribe-live-1` |
| Status (docs) | Stable | Stable |
| Use case | Pre-recorded files | Streaming, voice agents, phone calls |
| Languages | Up to 93, auto-detect, code-switching | 88, auto-detect, code-switching |
| Length limit | Up to 8 hours per request | 10-minute streaming sessions, then reconnect |
| Speaker diarization | Up to 8 speakers, recordings of 15 min or less | Not supported |
| Word timestamps | Yes | Not supported |
| Audio input | Files | Raw 16-bit PCM, 8 kHz or 16 kHz |
| Custom vocabulary | Up to 1,000 terms | Up to 1,000 terms |
| Paid input / output per 1M tokens | $1.25 / $7.50 | $2.50 / $15.00 |
| Approx. per minute | ~$0.0032 | ~$0.0064 |

Sources: the <a href="https://aistudio.google.com/docs/models/gemini-transcribe-1" target="_blank" rel="noopener">Transcribe 1 model page</a>, the <a href="https://aistudio.google.com/docs/models/gemini-transcribe-live-1" target="_blank" rel="noopener">Transcribe Live 1 model page</a> and the pricing page. Per-minute figures add the input and output per-minute rates the pricing page lists. For comparison, 3.5 Transcribe is listed at $2.00 / $12.00 per million tokens (about $0.005 per minute), so an hour of recorded audio drops from roughly $0.30 to roughly $0.19.

Google also says Transcribe 1 processes pre-recorded audio about 30% faster than 3.5 Transcribe, and that Live 1 is tuned not to cut speakers off during short, noisy replies or when they read out alphanumeric codes. Distribution beyond the API: generally available in Gemini for business via API and console, used for YouTube automatic captions (including Shorts) and the Gemini app, and rolling out to Chrome and Google Antigravity.

## Accuracy claims: what is Google's and what is not

Google's post cites Artificial Analysis: Transcribe 1 at 2.2% non-streaming word error rate (down from 2.6% for the previous model) and Live 1 at 2.6% streaming WER, ranked third. It also cites Voice Arena, where Live 1 is ranked first for streaming WER and entity accuracy and third for pre-recorded audio. On FLEURS, Google says 19 of 25 major languages scored under 5% WER/CER, but it does not list the 25 languages or per-language numbers.

These are vendor-selected benchmarks. Digital Trends' coverage attributes its performance figures to Google and does not include independent measurements. Treat the ranking as a reason to test, not as a result for your audio.

## Unverified or not disclosed

- **Per-language accuracy**: no language-by-language WER was published. Whether accented English, medical vocabulary or crosstalk-heavy meetings match the headline numbers is <strong>unverified</strong>.
- **Diarization across chunks**: for files over 15 minutes, the docs say to turn diarization off or split audio into 15-minute pieces. Whether speaker labels stay consistent across those pieces is not stated in the docs we checked.
- **3.5 Transcribe retirement**: the pricing page marks 3.5 Transcribe as previous-generation and recommends Transcribe 1. A shutdown date was <strong>not found</strong>.
- **Regional rollout**: Google did not give country-by-country timing for YouTube captions or the Gemini app.

## Practical steps

<div class="article-callout tip">
<strong>If you are deciding whether to switch</strong><br/>
1. <strong>Run a side-by-side</strong> on 10 to 20 representative recordings with 3.5 Transcribe and Transcribe 1, scoring WER and named-entity errors yourself. At the new rate, an hour of test audio costs well under a dollar.<br/>
2. <strong>Mind the free tier</strong>: the pricing page says free-tier content is used to improve Google's products and paid-tier content is not. Keep customer recordings on the paid tier; check HIPAA or other contractual requirements separately.<br/>
3. <strong>Split live and post-call work</strong>: use Live 1 for the real-time agent, then re-run the stored recording through Transcribe 1 when you need speaker labels or word timestamps. The Live 1 docs point to this pattern.<br/>
4. <strong>Seed custom vocabulary</strong> with product names, people and SKUs that your current transcripts get wrong.<br/>
5. <strong>Plan for the 10-minute session cap</strong> on Live 1: build reconnect logic before long calls hit it.
</div>

## Limits of this article

Based on Google's December 10 blog post, two Gemini API model pages, the Gemini API pricing page, and coverage from Digital Trends and The AI Newspaper (인공지능신문, Korean), all checked on December 12. We did not call the models. Prices and limits can change; check the pricing page before budgeting.

<p><em>Last verified 2026-12-12.</em></p>

<div class="article-callout info">
<strong>Sources (primary vs. press/analysis)</strong><br/>
· <span class="src-role">[Primary]</span> <a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/" target="_blank" rel="noopener">Google — Gemini Transcribe 1 and Gemini Transcribe Live 1 (2026-12-10)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://aistudio.google.com/docs/models/gemini-transcribe-1" target="_blank" rel="noopener">Gemini API docs — gemini-transcribe-1</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://aistudio.google.com/docs/models/gemini-transcribe-live-1" target="_blank" rel="noopener">Gemini API docs — gemini-transcribe-live-1</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://aistudio.google.com/docs/pricing" target="_blank" rel="noopener">Gemini Developer API pricing</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.digitaltrends.com/home-theater/gooogles-new-transcription-ai-models-will-make-sure-gemini-hears-you-right-and-youtubes-captions-arent-a-mess/" target="_blank" rel="noopener">Digital Trends — Google's new transcription AI models (2026-12-10)</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.aitimes.kr/news/articleView.html?idxno=43153" target="_blank" rel="noopener">The AI Newspaper (인공지능신문) — Google unveils two next-gen speech recognition models (2026-12-11, Korean)</a>
</div>

<div class="article-keypoints">
<ul>
<li>Google released Gemini Transcribe 1 (files) and Transcribe Live 1 (streaming) on December 10; both are marked Stable</li>
<li>Transcribe 1: up to 93 languages, 8-hour files, diarization for up to 8 speakers on clips of 15 minutes or less</li>
<li>Paid rate about $0.0032/min (~$0.19/hour) vs. about $0.005/min for 3.5 Transcribe</li>
<li>Accuracy rankings are Google-cited; no per-language WER and no 3.5 shutdown date published</li>
<li>Test on your own audio, keep customer data off the free tier, and pair Live 1 with Transcribe 1 for post-call labels</li>
</ul>
</div>
