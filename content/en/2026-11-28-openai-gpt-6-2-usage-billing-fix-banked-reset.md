---
title: "OpenAI Fixes GPT-6.2 Usage Metering: Astra Limits Arrive 40% Sooner, Sol 25% — How to Use the Banked Reset"
summary: "OpenAI says a launch-day billing mistake undercounted GPT-6.2 Astra and Sol usage for most subscribers. After the fix, the same work consumes more of a plan's allowance, so users hit limits 40% faster on Astra and 25% faster on Sol than last week. Past usage won't be charged, prices are unchanged, and Go, Plus, Pro and Business subscribers get one banked reset. A public-source analysis of what changed, how the reset works, and what remains unclear."
category: "ai-news"
date: "2026-11-28"
readingTime: 6
tags: ["OpenAI", "GPT-6.2", "Codex", "ChatGPT", "usage limits", "subscriptions", "AI pricing"]
---

<div class="article-tldr">
Late on November 25 Pacific time (02:50 UTC on November 26), Thibault Sottiaux, who works on Codex and ChatGPT at OpenAI, <a href="https://x.com/thsottiaux/status/2125784147889393806" target="_blank" rel="noopener">posted on X</a> that a billing mistake at the GPT-6.2 launch "incorrectly discounted GPT-6.2 Astra and Sol usage for most users." With the fix in place, the same work draws down more of your plan, and compared with last week you will reach limits <strong>40% faster on Astra and 25% faster on Sol</strong>. OpenAI won't bill the difference for past usage, subscription prices stay the same, and everyone on <strong>Go, Plus, Pro and Business</strong> gets <strong>one banked reset</strong>.
</div>

This is an analysis of public material: the X announcement, OpenAI's launch post and Help Center articles, and press coverage. We did not measure usage on any account before or after the correction.

## Who should care

- **Codex users on Plus or Business Standard**: both the 5-hour and weekly windows will fill sooner on Astra and Sol. Plans built around launch-week headroom need a second look.
- **Pro 100, Pro 200 and Pro 500 subscribers**: these plans run on a weekly allowance, so the point in the week where you run dry moves earlier.
- **Go subscribers**: you are included in the reset, which restores your monthly allowance.
- **Engineering managers budgeting seats or credits**: if you sized a team from the first days after November 17, you measured during the discount.
- **API developers**: this is about subscription allowances. API token prices follow their own rate card and did not change.

## What OpenAI has confirmed

<div class="article-stats">
<strong>Models affected</strong> GPT-6.2 Astra and GPT-6.2 Sol (launched November 17); other models unaffected<br/>
<strong>Change</strong> limits reached 40% faster on Astra, 25% faster on Sol, versus last week<br/>
<strong>Past usage</strong> no retroactive charge<br/>
<strong>Make-good</strong> one banked reset for Go, Plus, Pro and Business<br/>
<strong>Reset condition</strong> at least one covered allowance below 80% remaining; not available in the mobile app<br/>
<strong>API prices (unchanged)</strong> Astra $8 input / $0.40 cached input / $40 output per million tokens; Sol $2 / $0.10 / $10
</div>

### The correction in context

OpenAI's <a href="https://openai.com/index/introducing-gpt-6-2-astra-sol/" target="_blank" rel="noopener">November 17 launch post</a> pitched both models as delivering "better results on demanding tasks with fewer output tokens, so you can get more done within your usage limits." Some of the extra headroom people felt in launch week turns out to have come from metering, not model efficiency. Sottiaux still says Astra and Sol should go further per plan than GPT-6 Astra and GPT-6.1 Sol, but OpenAI has not published a matched workload showing how much further.

Both models run in ChatGPT Work and Codex, which <a href="https://learn.chatgpt.com/docs/whats-new/gpt-62-astra-sol" target="_blank" rel="noopener">share one usage allowance</a> according to OpenAI's product notes.

### How the banked reset works

OpenAI's Help Center article <a href="https://help.openai.com/en/articles/20001498-how-resets-work-in-codex" target="_blank" rel="noopener">How resets work in Codex</a> lays out the rules:

- **Where to redeem**: Settings > Usage & billing in the desktop app, or Usage settings on the web. In Codex CLI, type `/usage` and pick Redeem reset. The mobile app has no reset controls.
- **When it works**: at least one allowance the reset covers must have less than 80% remaining. Otherwise you see "Your usage does not need a reset right now" and the reset stays banked.
- **What it restores**: Go's monthly allowance; the 5-hour and weekly allowances on Plus and Business Standard; the weekly allowance on Pro 100, 200 and 500. Image generation, file uploads and regular Chat Voice limits are separate and unchanged.
- **Side effect on timing**: a reset that restarts a period also moves the next refresh. Restart a weekly window on Tuesday that was due Friday, and it next renews the following Tuesday. Your billing date does not move.
- **Expiry**: shown in your account and the offer. Support will not extend, replace or reissue free resets that lapse.

### December brings one shared meter

Separately, OpenAI's <a href="https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits" target="_blank" rel="noopener">usage-limits article</a> says that starting in December, Plus, Pro and Business allowances will be shared across ChatGPT and Codex and measured in tokens. Instant chat will not draw from that allowance. OpenAI expects most users "won't need to wait for their usage to reset more often than they do now," but has not published per-plan numbers for the combined meter.

## Still unclear

- **What "40% faster" means in work terms**: OpenAI did not publish before-and-after metering rates. If it means each task now costs 1.4 times as much allowance, a fixed Astra allowance covers about 71% of last week's work and Sol about 80%. That is arithmetic on an assumption, not an OpenAI figure; <a href="https://www.infoworld.com/article/4253883/openais-gpt%E2%80%916-2-correction-means-you-get-less-ai-for-the-same-fee.html" target="_blank" rel="noopener">InfoWorld</a> notes the post did not say which reading is correct.
- **Cause and scope**: OpenAI has not said what was miscounted or which users escaped the discount (<strong>unconfirmed</strong>).
- **Enterprise and Edu**: neither is named in the make-good, and the post does not say whether credit-based workspaces were undercharged (<strong>unconfirmed</strong>).
- **Overage cost**: InfoWorld, citing OpenAI documentation, reports that GPT-6.2 usage beyond plan limits paid with credits costs three times the standard rate through February 28, 2027 and six times from March 1. We did not locate that OpenAI page for this article.
- **Business Fast Mode**: some outlets report free Fast Mode for Business users through year-end; it does not appear in the OpenAI post or Help Center pages checked here (<strong>unconfirmed</strong>).
- **Expiry window**: some reports say the reset expires about a month after it is granted. OpenAI's documentation says to check the date shown on your account, which is the figure to trust.

## What it means for US and global subscribers

Prices did not go up, but what a plan buys went down relative to launch week. <a href="https://www.businessinsider.com/openai-token-billing-cost-discount-mistake-sol-astra-2026-11" target="_blank" rel="noopener">Business Insider</a> and <a href="https://thenextweb.com/news/openai-billing-mistake-gpt-6-2-usage-limits" target="_blank" rel="noopener">The Next Web</a> both framed the episode around that gap: the subscription fee is fixed, but the amount of work it covers depends on metering the vendor can correct. For a Plus subscriber doing occasional coding, the practical change may be one extra wait per week. For a team running long Codex agent sessions on Business seats, it can mean revisiting how many seats or credits a sprint needs.

The timing also matters. The correction lands a few weeks before December's shared ChatGPT-and-Codex meter, so any baseline you build now will need to be rebuilt again after that change.

<div class="article-callout tip">
<strong>What you can do now</strong><br/>
1. <strong>Find your reset</strong>: open Usage on the web or desktop app and look for "1 reset available" or "Full reset," plus the expiry date. It won't show on your phone.<br/>
2. <strong>Time it well</strong>: the reset only works below 80% remaining and shifts your next refresh. If your regular refresh is a day away, hold it; spend it when a deadline collides with an empty allowance, and before it expires.<br/>
3. <strong>Split work by model</strong>: Astra's metering moved more than Sol's. Keep Astra for cross-service debugging and hard reasoning; route reviews and small edits to Sol.<br/>
4. <strong>Rebuild your baseline</strong>: pick a handful of representative tasks, run them on the same model and reasoning effort, and note how far the Usage meter drops. Repeat after the December merge.<br/>
5. <strong>If you keep hitting limits</strong>: compare a plan upgrade, add-on credits and the API on the same tasks. API calls are billed per token, separate from subscription allowances.
</div>

## Limitations

This article relies on Sottiaux's X post, OpenAI's launch post, three OpenAI Help Center articles and the ChatGPT product notes, checked on November 28, 2026, plus reporting from InfoWorld, Business Insider, The Next Web and Korean outlets. No account usage was measured. Reset expiry and real per-plan capacity can vary by account, and OpenAI may publish more detail.

<p><em>Last verified 2026-11-28.</em></p>

<div class="article-callout info">
<strong>Sources (primary vs. press/analysis)</strong><br/>
· <span class="src-role">[Primary]</span> <a href="https://x.com/thsottiaux/status/2125784147889393806" target="_blank" rel="noopener">Thibault Sottiaux (OpenAI) on X — GPT-6.2 billing correction (2026-11-26 UTC)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://openai.com/index/introducing-gpt-6-2-astra-sol/" target="_blank" rel="noopener">OpenAI — Introducing GPT-6.2 Astra and Sol (2026-11-17)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://learn.chatgpt.com/docs/whats-new/gpt-62-astra-sol" target="_blank" rel="noopener">ChatGPT Learn — GPT-6.2</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://help.openai.com/en/articles/20001498-how-resets-work-in-codex" target="_blank" rel="noopener">OpenAI Help Center — How resets work in Codex</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits" target="_blank" rel="noopener">OpenAI Help Center — Understanding ChatGPT and Codex usage limits</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan" target="_blank" rel="noopener">OpenAI Help Center — Using Codex with your ChatGPT plan</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.infoworld.com/article/4253883/openais-gpt%E2%80%916-2-correction-means-you-get-less-ai-for-the-same-fee.html" target="_blank" rel="noopener">InfoWorld — OpenAI's GPT-6.2 correction means you get less AI for the same fee</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.businessinsider.com/openai-token-billing-cost-discount-mistake-sol-astra-2026-11" target="_blank" rel="noopener">Business Insider — OpenAI billing error means new AI model users will hit limits faster</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://thenextweb.com/news/openai-billing-mistake-gpt-6-2-usage-limits" target="_blank" rel="noopener">The Next Web — OpenAI fixes a GPT-6.2 billing mistake, and users hit limits 40% faster</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.digitaltoday.co.kr/news/articleView.html?idxno=718631" target="_blank" rel="noopener">DigitalToday (Korean) — OpenAI admits GPT-6.2 launch billing error</a>
</div>

<div class="article-keypoints">
<ul>
<li>OpenAI says GPT-6.2 Astra and Sol subscription usage was undercounted for most users from launch and has corrected it</li>
<li>Versus last week, limits arrive 40% sooner on Astra and 25% sooner on Sol; subscription and API prices are unchanged</li>
<li>No retroactive charge; Go, Plus, Pro and Business subscribers get one banked reset</li>
<li>Redeem on web, desktop or Codex CLI (not mobile) when a covered allowance is below 80%; it moves your next refresh time</li>
<li>December merges ChatGPT and Codex into one token-based meter; exact metering rates, cause and Enterprise/Edu impact remain unconfirmed</li>
</ul>
</div>
