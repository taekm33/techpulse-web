---
title: "GPT-Live-1.2: ChatGPT Voice Can Now Watch Your Camera While It Talks, on Paid Mobile Plans"
summary: "OpenAI released GPT-Live-1.2 on December 18, a voice model that listens, speaks and sees at the same time. Live video and phone screen sharing are for Plus, Pro, Business and Enterprise on iOS and Android; Free and Go get an audio-only version. This public-source analysis covers app version requirements, usage limits, API costs, what OpenAI says about retention, and the failure modes in its own system card."
category: "ai-news"
date: "2026-12-19"
readingTime: 6
tags: ["OpenAI", "ChatGPT", "GPT-Live-1.2", "voice AI", "live video", "screen sharing"]
---

<div class="article-tldr">
OpenAI released <strong>GPT-Live-1.2</strong> on <strong>December 18</strong>. According to <a href="https://openai.com/index/introducing-gpt-live-1-2/" target="_blank" rel="noopener">its announcement</a>, ChatGPT can keep watching your phone camera or shared phone screen while it listens and speaks. Video and screen sharing need a <strong>Plus, Pro, Business or Enterprise</strong> plan and the <strong>iOS or Android app</strong>. Free and Go users get GPT-Live-1.2 Quip, which is audio only. The rollout is staged, so paid accounts may get the new voice before the camera button appears.
</div>

This is an analysis of public sources: OpenAI's announcement, Help Center, release notes, system card and developer documentation, plus press coverage. We did not run the feature or measure its performance.

## Who this matters for

- **Plus and Pro subscribers**: video is included, and OpenAI says turning it on does not drain your allowance any faster.
- **Free and Go users**: the voice model changes, but you get no camera or screen sharing. Go is not a cheaper route to video.
- **Blind and low-vision users**: Be My Eyes has been testing the model. OpenAI also warns against relying on it to spot danger, covered below.
- **Enterprise admins**: a "Share screen and video in Voice" workspace setting controls whether members see the controls at all.
- **Developers**: the full model is in the API, with a higher per-minute rate when video is on.

## Confirmed facts (OpenAI sources)

<div class="article-stats">
<strong>Released</strong> December 18, 2026<br/>
<strong>Where video works</strong> ChatGPT for iOS and Android only; not web, desktop, Codex or calls with a dot<br/>
<strong>App version</strong> 1.2026.314 or later; 1.2026.335 or later for Work on Android<br/>
<strong>New voices</strong> 15, covering English (UK, India, Australia, Ireland), Egyptian Arabic, Mandarin, Spanish (Spain) and Turkish<br/>
<strong>Not at launch</strong> Enterprise workspaces with UAE inference residency stay on Live 1.1, audio only<br/>
<strong>API price</strong> $0.05 per active minute for audio, $0.07 with video, $0.02 on standby
</div>

### What changed

<a href="/2026-07-09-openai-gpt-live-full-duplex-voice/">GPT-Live-1, released in July</a>, could listen and talk simultaneously but had no video. Version 1.2 feeds camera or screen frames into the same conversation, so the model can adjust mid-answer or speak up first when something changes. OpenAI's examples include following furniture assembly, translating menus and signs, and walking through an unfamiliar app.

Live video in ChatGPT is not new in itself. <a href="https://thenextweb.com/news/gpt-live-1-2-chatgpt-live-video-screen-sharing" target="_blank" rel="noopener">TNW</a> notes it first arrived in December 2024 on Advanced Voice Mode, which OpenAI has since retired. The <a href="https://help.openai.com/en/articles/20001274-chatgpt-voice" target="_blank" rel="noopener">Help Center</a> says some users are still switched to Advanced Voice automatically when they share video.

### Access and limits by plan

| Plan | Voice model | Video and screen sharing | Usage, per the Help Center |
|---|---|---|---|
| Free | 1.2 Quip | No | Limited; may change |
| Go | 1.2 Quip | No | 3 hours per rolling 24 hours |
| Plus | 1.2 | Yes | Moving to shared five-hour and weekly limits |
| Pro | 1.2 | Yes | Shared weekly ChatGPT and Codex allowance |
| Business | 1.2 | Depends on workspace permissions | Shared limits, or 1.25 credits per minute where billed separately |
| Enterprise (USD billing) | 1.2 | Depends on admin setting | $0.05 per connected minute, plus $0.02 with video, plus tokens |

The <a href="https://help.openai.com/en/articles/6825453-chatgpt-release-notes" target="_blank" rel="noopener">December 18 release notes</a> say video does not use up Plus, Pro or Business allowances faster. The Help Center also says video and screen sharing "can have separate limits." It gives no number of minutes.

### What it costs to build with

Under the <a href="https://developers.openai.com/api/docs/models/gpt-live-1.2" target="_blank" rel="noopener">published API rates</a>, a 10-minute support call with video on throughout comes to $0.70, against $0.50 for audio alone. Backend model and tool usage is billed on top, so treat that as a floor. A new <code>speech_eagerness</code> setting controls how quickly the model replies during pauses. Quip is not available in the API.

## The failure modes OpenAI describes

- **False confirmation**: the model can miss quick movements, misread small text, or say you finished a step you skipped. That last one matters most for repairs.
- **Not a safety monitor**: the <a href="https://deploymentsafety.openai.com/gpt-live-1-2" target="_blank" rel="noopener">system card</a> says users should not rely on it to watch their surroundings or alert them to an emergency.
- **Better overall, worse in one area**: on OpenAI's deliberately difficult video tests, 93.8% of responses were graded safe, up from 76.5% for Advanced Voice Mode. On a subset of eating disorder scenarios taken from earlier red teaming, it scored significantly lower than the older mode.
- **A gap for parents**: crisis resources and parent notifications still depend mainly on the audio transcript. Signs of harm visible only on camera may not trigger them.
- **Higher-risk classification**: OpenAI rates GPT-Live-1.2 "High" for biological and chemical capability, a first for the GPT-Live family, and says it added safeguards for that.

On quality, OpenAI says the model beat or tied the others it compared on four of five video benchmarks. Some rival scores come from those companies' own publications and others from OpenAI's runs, so this is <strong>not an independent ranking</strong>.

## Privacy: what is and is not spelled out

The Help Center says audio clips from Live conversations are stored with the transcript and kept for 30 days. Deleting a chat removes its clips within 30 days, with exceptions for security, safety or legal reasons. Clips are used for training only if you opt in to sharing them. Transcripts are handled separately and may be used if "Improve the model for everyone" is on.

Retention of the <em>new</em> live video is less clear. The article describes stored video clips only for past Advanced Voice conversations. The system card adds that trained reviewers can examine video frames or clips when a conversation is flagged for suicide, weapons or teen safety concerns.

## Unconfirmed and outlook

- How many minutes of video each plan allows: <strong>not published</strong>.
- How long new Live video clips are kept: <strong>not stated clearly</strong>.
- Country-by-country availability: the announcement says all users on the listed plans, while the Help Center says options can vary by region. We found no list of excluded countries.
- <a href="https://techcrunch.com/2026/12/18/openai-adds-live-video-chat-to-chatgpt/" target="_blank" rel="noopener">TechCrunch</a> suggests a model like this could help OpenAI's upcoming hardware if it includes a camera. That is the outlet's speculation, not an announced plan.

<div class="article-callout tip">
<strong>What you can do now</strong><br/>
1. <strong>No camera button?</strong> Update the app, confirm you are on 1.2026.314 or later, then allow time for the staged rollout. On a work account, ask your admin about the sharing setting.<br/>
2. <strong>Start it</strong>: open Voice, then tap the video icon. For your screen, tap + and choose Share screen.<br/>
3. <strong>Clear your screen first</strong>: close banking, messaging and authenticator apps and silence notifications before sharing.<br/>
4. <strong>Verify anything costly to get wrong</strong>: read medication doses, contract terms and parking signs yourself. Do not accept "that step is done" for electrical, gas or vehicle work.<br/>
5. <strong>Check the data settings</strong>: under Settings > Data controls, confirm whether audio and video recordings are shared for training.
</div>

## Limits of this article

Everything here reflects documents checked on December 19. We did not run the feature, so we make no judgment on responsiveness, accent quality or when a given account will receive it. The Help Center page is being updated frequently, and limits may change.

<p><em>Last verified 2026-12-19.</em></p>

<div class="article-callout info">
<strong>Sources (primary vs. press/analysis)</strong><br/>
· <span class="src-role">[Primary]</span> <a href="https://openai.com/index/introducing-gpt-live-1-2/" target="_blank" rel="noopener">OpenAI — Introducing GPT-Live-1.2 with full-duplex video (2026-12-18)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://help.openai.com/en/articles/20001274-chatgpt-voice" target="_blank" rel="noopener">OpenAI Help Center — ChatGPT Voice</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://help.openai.com/en/articles/6825453-chatgpt-release-notes" target="_blank" rel="noopener">OpenAI — ChatGPT release notes (2026-12-18)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://deploymentsafety.openai.com/gpt-live-1-2" target="_blank" rel="noopener">OpenAI — GPT-Live-1.2 system card</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://developers.openai.com/api/docs/models/gpt-live-1.2" target="_blank" rel="noopener">OpenAI developer docs — GPT-Live-1.2 model and pricing</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://thenextweb.com/news/gpt-live-1-2-chatgpt-live-video-screen-sharing" target="_blank" rel="noopener">TNW — OpenAI's GPT-Live-1.2 lets ChatGPT see through your camera as it talks</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://techcrunch.com/2026/12/18/openai-adds-live-video-chat-to-chatgpt/" target="_blank" rel="noopener">TechCrunch — OpenAI adds live video chat to ChatGPT</a>
</div>

<div class="article-keypoints">
<ul>
<li>GPT-Live-1.2 lets ChatGPT listen, speak and watch your camera or phone screen at once</li>
<li>Video needs Plus or higher and the iOS or Android app; Free and Go are audio only</li>
<li>API calls cost $0.07 per active minute with video, $0.05 without, before backend usage</li>
<li>OpenAI warns it may say a skipped step is complete and should not be used as a safety monitor</li>
<li>Exact video limits and retention of new live video clips are not clearly published</li>
</ul>
</div>
