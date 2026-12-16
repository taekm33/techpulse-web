---
title: "OpenAI Skydive: ChatGPT Now Operates Your Mac in Real Time, for Pro and Business Premium First"
summary: "On December 14 OpenAI launched Skydive, a mode in the ChatGPT Mac app that watches your screen and clicks, types and navigates apps while you talk or type. It is rolling out to Pro users outside the EEA, UK and Switzerland and to Business Premium users globally; Windows is promised 'soon' with no date. There is no extra fee, but it draws down shared ChatGPT and Codex limits, which OpenAI estimates at 5 to 25 hours a week. This public-source analysis covers who gets it, what the speed claims do and do not show, the permissions it needs, and what to check before turning it on."
category: "ai-news"
date: "2026-12-16"
readingTime: 6
tags: ["OpenAI", "ChatGPT", "Skydive", "computer use", "AI agents", "macOS"]
---

<div class="article-tldr">
On <strong>December 14</strong>, OpenAI introduced <strong>Skydive</strong> in the ChatGPT desktop app for macOS. According to <a href="https://openai.com/index/meet-skydive/" target="_blank" rel="noopener">OpenAI's announcement</a>, you speak or type an instruction and ChatGPT watches your screen in real time, then clicks, types and moves through apps for you. It is rolling out to <strong>Pro users outside the EEA, UK and Switzerland</strong> and to <strong>all Business Premium users</strong>. Windows and Pro users in the excluded regions are coming "soon." There is no separate price; usage comes out of your existing ChatGPT and Codex allowance.
</div>

This is an analysis of public sources: OpenAI's announcement, two Help Center articles, the Skydive appendix to the GPT-6.1 Terra system card, and press coverage. We did not install or run Skydive, and the performance figures below are OpenAI's own.

## Who this matters for

- **Mac users on a ChatGPT Pro plan in the US and most non-European markets**: you are in the first wave, though a staged rollout means the icon may not appear on every account at once.
- **Pro users in the EEA, UK or Switzerland**: not yet. The <a href="https://help.openai.com/articles/20001745" target="_blank" rel="noopener">Skydive Help Center article</a> says Pro access is unavailable there for now.
- **IT and security teams at Business Premium customers**: the Help Center says seat holders can use it wherever ChatGPT is available, so it can reach employee Macs before you have a policy for it.
- **Plus, Go and Free users, and Windows users**: not included. <a href="https://www.macrumors.com/2026/12/14/openai-skydive-real-time-mac-control/" target="_blank" rel="noopener">MacRumors</a> reports the Free, Go and Plus plans are excluded.

## Confirmed facts (OpenAI sources)

<div class="article-stats">
<strong>Announced</strong> December 14, 2026, OpenAI blog<br/>
<strong>Form</strong> New interface inside the ChatGPT macOS desktop app; update to the latest version<br/>
<strong>Model</strong> GPT-6 family; safety results are in the Skydive appendix of the GPT-6.1 Terra system card<br/>
<strong>Eligible</strong> Pro (outside EEA, UK, Switzerland); Business Premium (wherever ChatGPT is available)<br/>
<strong>Coming</strong> Windows and excluded-region Pro users, "soon" (no date)<br/>
<strong>Price</strong> No add-on fee; draws on ChatGPT and Codex usage limits<br/>
<strong>macOS permissions</strong> Screen Recording, Accessibility (to click and type), Microphone (optional, for voice)
</div>

### How it works

OpenAI says Skydive can start on the first step while you are still describing the task, and you can switch between voice and text in one session. <a href="https://www.testingcatalog.com/openai-launches-skydive-for-real-time-computer-use-on-mac/" target="_blank" rel="noopener">TestingCatalog</a>, summarizing OpenAI's materials, notes that it streams a live video feed of the desktop to the model instead of taking one screenshot at a time. It can also draw overlays and annotations on screen.

You stay in charge of the cursor. Moving the mouse takes control back immediately. An on-screen stop button or pressing Escape twice halts it, and cursor speed is adjustable. Before actions such as sending a message or permanently deleting files, it pauses for a few seconds and asks you to review.

### Usage: if your whole allowance went to Skydive

| Plan | Monthly price | Hours per week (OpenAI estimate) |
|---|---|---|
| Pro 100 | $100 | ~5 |
| Pro 200 | $200 | ~10 |
| Pro 500 (Default speed) | $500 | ~25 |
| Pro 500 (Fastest speed) | $500 | ~2.7 |
| Business Premium | not checked for this article | ~5 |

Monthly prices are from OpenAI's <a href="https://help.openai.com/articles/9793128-about-chatgpt-pro-tiers" target="_blank" rel="noopener">Pro tiers help page</a>. The hours assume you spend nothing on other ChatGPT or Codex work, so real figures will be lower. The Help Center adds that listening counts toward usage even when you are not speaking, and that Skydive pauses to ask before continuing once you hit 50% of your 5-hour or weekly allowance. Fastest speed is only offered on Pro 500 and burns allowance much faster.

### OpenAI's performance claims (self-reported, not independently verified)

OpenAI says response time is 17 times faster at Default speed and 26 times faster at Fastest than ChatGPT's existing computer use running the same GPT-6.1 Terra model on its Fast tier. On the OSWorld 2.1 computer-use benchmark, it reports similar accuracy to the existing feature but about 2 minutes per task instead of about 11. It puts the median human time on those tasks at 1.6 hours.

## Privacy and safeguards

- **Not retained**: OpenAI says it does not save screen images, video or microphone audio from Skydive sessions and does not train on that data.
- **May be retained**: if safety checks flag a concern, OpenAI may keep a transcript, a text summary of the screen and a record of actions. Any ChatGPT or Codex conversation Skydive opens follows your normal ChatGPT training settings, per the Help Center.
- **Real-time checks**: a safety layer reviews actions as they happen and can block a response or stop an action before it runs.
- **Red teaming**: the <a href="https://deploymentsafety.openai.com/gpt-6-1-terra/skydive" target="_blank" rel="noopener">system card appendix</a> reports 18 human testers spending about 400 hours, producing 31 initial findings. Of 24 retested after fixes, 6 still reproduced the harm and 2 partially did. The appendix cautions that these tests are adversarial by design and do not represent production error rates.

## Unconfirmed and outlook

- **Supported languages**: neither the announcement nor the Help Center lists them. How well non-English voice commands work is <strong>unconfirmed</strong>.
- **Minimum macOS version and Apple silicon**: not stated. OpenAI only requires the latest app version (<strong>unconfirmed</strong>).
- **Windows and Europe dates**: "soon," with no date.
- **Business Premium admin controls**: we did not find public documentation on how admins enable or disable Skydive for a workspace (<strong>unconfirmed</strong>).
- **How far the speed claims generalize**: the 17x to 26x figures compare Skydive with OpenAI's own earlier feature, not with other vendors' agents. OpenAI itself says Skydive is still limited by how fast apps and websites respond, and some apps cap how fast they can be operated.
- **Background**: MacRumors notes Skydive follows OpenAI's acquisition of the company behind the Mac app Sky, built by Ari Weinstein and Conrad Kramer, who earlier created Workflow (which became Apple's Shortcuts). OpenAI's announcement does not describe how the two products relate.

<div class="article-callout tip">
<strong>Before you turn it on</strong><br/>
1. <strong>Treat the permissions as broad</strong>: with Screen Recording and Accessibility granted, anything visible on screen becomes model input. Close password managers, messaging apps and customer records first.<br/>
2. <strong>Start with reversible work</strong>: file cleanup, formatting, gathering research. Do not hand it payments, banking or contract signing.<br/>
3. <strong>Watch the allowance</strong>: Pro 100 tops out around 5 hours a week even if you do nothing else, and Codex users share the same pool. Plan around the 50% prompt.<br/>
4. <strong>For Business Premium, set policy first</strong>: decide which roles may use screen-control agents and whether regulated data can be on screen, then tell employees before it shows up in their app.<br/>
5. <strong>Check your region</strong>: if you are on Pro in the EEA, UK or Switzerland, expect no access yet; OpenAI has given no date for those regions.
</div>

## Limits of this article

Based on OpenAI's announcement, the Skydive and Pro tiers Help Center articles, and the GPT-6.1 Terra system card appendix, plus coverage from MacRumors and TestingCatalog, all checked on December 16. We did not install or run Skydive. Speed figures are OpenAI's own, and eligible plans and usage estimates may change.

<p><em>Last verified 2026-12-16.</em></p>

<div class="article-callout info">
<strong>Sources (primary vs. press/analysis)</strong><br/>
· <span class="src-role">[Primary]</span> <a href="https://openai.com/index/meet-skydive/" target="_blank" rel="noopener">OpenAI — Meet Skydive (2026-12-14)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://help.openai.com/articles/20001745" target="_blank" rel="noopener">OpenAI Help Center — Skydive permissions, regions and usage</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://help.openai.com/articles/9793128-about-chatgpt-pro-tiers" target="_blank" rel="noopener">OpenAI Help Center — About ChatGPT Pro tiers</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://deploymentsafety.openai.com/gpt-6-1-terra/skydive" target="_blank" rel="noopener">OpenAI GPT-6.1 Terra system card — Skydive appendix</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.macrumors.com/2026/12/14/openai-skydive-real-time-mac-control/" target="_blank" rel="noopener">MacRumors — OpenAI Launches Skydive for Real-Time Mac Control (2026-12-14)</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.testingcatalog.com/openai-launches-skydive-for-real-time-computer-use-on-mac/" target="_blank" rel="noopener">TestingCatalog — OpenAI launches Skydive for real-time computer use on Mac</a>
</div>

<div class="article-keypoints">
<ul>
<li>OpenAI launched Skydive on December 14: ChatGPT for Mac watches your screen and clicks and types on voice or text instructions</li>
<li>Rolling out to Pro (outside EEA, UK, Switzerland) and Business Premium; Windows and Europe "soon"</li>
<li>No add-on fee, but it shares ChatGPT and Codex limits: about 5 hours a week on Pro 100 if used for nothing else</li>
<li>17x to 26x speed figures are OpenAI's comparison with its own earlier feature; supported languages and macOS requirements are not published</li>
<li>Needs Screen Recording and Accessibility access, so close sensitive apps and start with reversible tasks</li>
</ul>
</div>
