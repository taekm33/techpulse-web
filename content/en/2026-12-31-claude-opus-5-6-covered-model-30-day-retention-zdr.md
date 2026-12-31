---
title: "Claude Opus 5.6 and 30-Day Data Retention: What Zero Data Retention Customers Need to Change"
summary: "Anthropic designated Claude Opus 5.6 a Covered Model on December 21, so prompts and outputs are retained for at least 30 days by default, including for most zero data retention (ZDR) customers. Consumer plans are unaffected. This public-source guide explains who is affected on the API, Claude Code, Bedrock, Google Cloud and Foundry, the errors to expect, and how Legacy ZDR, Enterprise Frontier Safeguards and staying on Opus 5.5 compare."
category: "ai-news"
date: "2026-12-31"
readingTime: 7
tags: ["Claude", "Opus 5.6", "Anthropic", "data retention", "zero data retention", "enterprise security"]
---

<div class="article-tldr">
<strong>Bottom line</strong>: Claude Opus 5.6 is on Anthropic's <a href="https://support.claude.com/en/articles/15425695-covered-models" target="_blank" rel="noopener">Covered Models list</a> as of December 21, the day it launched. Prompts and completions sent to it are kept for <strong>at least 30 days</strong> by default, on every platform that offers it. Consumer plans (Free, Pro, Max, Ultra) see no change. The people who need to act are organizations running <strong>zero data retention (ZDR)</strong> on the API, in Claude Code under Claude Enterprise, or through Amazon Bedrock, Google Cloud or Microsoft Foundry. Their options: qualify for Legacy ZDR on Opus 5.6 (internal use and non-promptable products only), move to Enterprise Frontier Safeguards (beta), stay on Opus 5.5, or accept 30-day retention.
</div>

This is an analysis of Anthropic's help center, developer documentation and press coverage. We did not change settings in a live Console or cloud account. The Decoder reported the change on December 30, but the designation itself dates to launch day.

## Who has to act

- **API teams with ZDR workspaces.** Opus 5.6 needs retention turned on for the workspace, unless you qualify for the exception below.
- **Claude Enterprise organizations running Claude Code with ZDR.** Anthropic's docs say Opus 5.6 is the default model on most plans, so unqualified ZDR orgs will see requests refused.
- **Bedrock and Google Cloud customers with retention off.** Calls to Opus 5.6 return an error until retention (Bedrock) or data sharing (Google Cloud) is turned on in each region you use, unless ZDR for Opus 5.6 has been activated on your account or project.
- **Not affected:** consumer plans, and Claude chat or Cowork inside Claude Enterprise, which Anthropic says already run with standard retention.

## What the policy says

<div class="article-stats">
<strong>Covered Models</strong> Opus 5.6 (designated Dec 21, 2026); Fable 5.2 and Mythos 5.2 (Nov 9); Fable 5.1 and Mythos 5.1 (Aug 31); Fable 5 and Mythos 5 (Jun 9)<br/>
<strong>Default retention</strong> At least 30 days, then automatic deletion, unless under safety investigation or legally required<br/>
<strong>In force since</strong> June 9, 2026, starting with Mythos-class models<br/>
<strong>Scope</strong> Follows the model: Claude apps, Claude Platform, Bedrock, Google Cloud Agent Platform, Foundry<br/>
<strong>Exception</strong> Eligible enterprises keep Legacy ZDR on Opus 5.6 for internal use and products whose users can't prompt Claude
</div>

Anthropic's rationale, in its <a href="https://support.claude.com/en/articles/15425996-data-retention-practices-for-covered-models" target="_blank" rel="noopener">retention practices article</a>, is that some misuse only shows up across many requests. It cites Best-of-N jailbreaking, which fires hundreds of small prompt variations, and says spotting such patterns "requires temporarily retaining prompts and outputs so they can be analyzed together."

Retained data is screened by automated systems first. Human review happens only through a controlled path, such as content flagged by those systems, by a small set of approved reviewers, and every access is written to a tamper-proof log, according to Anthropic. Eligible organizations can add customer-managed encryption keys and access transparency logs.

ZDR was never literally zero. The <a href="https://code.claude.com/docs/en/zero-data-retention" target="_blank" rel="noopener">Claude Code ZDR page</a> says sessions flagged for Usage Policy violations, or data Anthropic must keep by law, may be retained for up to two years, which it describes as consistent with its standard ZDR policy.

## Platform by platform

| Where you run Claude | To use Opus 5.6 from a ZDR setup | Where retained data lives |
|---|---|---|
| Claude Platform (direct API) | Turn on retention for the specific workspace on the Console's Data retention page; other ZDR workspaces are untouched | Anthropic |
| Claude Platform on AWS | Same workspace-level setting as the direct API | Anthropic |
| Amazon Bedrock | Enable data retention per region; until then, Opus 5.6 calls error out | Inside AWS |
| Google Cloud Agent Platform | Enable data sharing per region; until then, Opus 5.6 calls error out | Inside Google Cloud |
| Microsoft Foundry | Retention is set per Azure subscription; a ZDR subscription needs a separate subscription for Covered Models | Not stated |
| Claude Code (Enterprise with ZDR) | Switch models, or change the retention setting; Anthropic says admin-console controls for the Primary Owner are being released | Depends on setup |

If Claude Code shows "In order to access this model, your organization or workspace must have data retention enabled.", the docs say to run <code>/model claude-opus-5-5</code>. If the message comes back, find where the model is pinned and change it there.

## Comparing the options

| | Legacy ZDR on Opus 5.6 | Enterprise Frontier Safeguards | Accept 30-day retention | Stay on Opus 5.5 |
|---|---|---|---|---|
| Who qualifies | Eligible enterprises, after confirmation and accepting terms; internal use or non-promptable products only | Organizations Anthropic approves; public beta | Any commercial customer | Existing ZDR customers |
| Prompts and outputs | Not retained | Encrypted copies go to <strong>your own bucket</strong> | Held by Anthropic or your cloud for 30+ days | Per existing agreement |
| Who reviews flagged cases | No automated safety monitoring | Your team | A small Anthropic team (or yours) | Unchanged |
| Extra cost | Not stated | No Anthropic charge; your cloud bills storage, reads/writes and egress | Not stated | Not stated (model pricing separate) |
| Watch out for | Not usable for products where end users type open-ended prompts | Not HIPAA-eligible; applies to every request in the workspace | Fit with your DPA and customer contracts | You give up the newer model |

The EFS details come from the <a href="https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/overview" target="_blank" rel="noopener">developer docs</a>, which say EFS changes neither model behavior, API pricing nor rate limits. It does not cover data that platform features store for themselves, such as code execution containers, Files API uploads, Batch API results and Managed Agents sessions. Anthropic's <a href="https://claude.com/resources/articles/zero-data-retention-with-enterprise-frontier-safeguards" target="_blank" rel="noopener">November 23 beta announcement</a> says EFS data is never used for model or classifier training. For the default 30-day path, the help center points to Anthropic's Privacy Center rather than restating usage terms, so check that alongside your contract.

## A decision guide

1. **You don't need Opus 5.6 yet.** Pin Opus 5.5. Anthropic says existing ZDR carries on for Opus 5.5 and earlier. This is the least disruptive move.
2. **The workload is internal, or end users can't prompt the model.** Ask your account team about Legacy ZDR eligibility. It applies only after confirmation and acceptance of terms; on Bedrock and Google Cloud, only once ZDR for Opus 5.6 is active on the account or project.
3. **Customers type free-form prompts into your product.** Legacy ZDR does not cover you. Your choices are EFS (if approved) or 30-day retention.
4. **You handle protected health information.** EFS is explicitly outside HIPAA and BAA coverage. Anthropic says to keep PHI workloads in a Legacy ZDR organization, or in a separate HIPAA-ready organization.
5. **You'll accept retention but want to contain it.** On Claude Platform the setting is per workspace, so create an Opus 5.6 workspace with retention and leave the rest on ZDR.

## Regional notes for US, UK and EU teams

- **Regulated sectors.** Anthropic's EFS announcement says it developed EFS further with more than 100 customers, including many in industries with strict data-visibility rules such as healthcare, financial services and law. That tells you where the friction is, but it is not a compliance opinion; your privacy and legal teams still need to map 30-day retention against your DPA, customer commitments and, in the EU and UK, GDPR obligations. Anthropic's pages do not discuss GDPR specifically.
- **Cloud regions.** Bedrock and Google Cloud settings are per region, so a multi-region deployment means repeating the change everywhere you call Opus 5.6.
- **Foundry lag.** EFS support for Microsoft Foundry is listed as "coming soon," so Azure-first shops currently choose among a separate subscription with retention, Legacy ZDR if they qualify, or staying on Opus 5.5.

## Still unknown

- The precise eligibility test for Legacy ZDR beyond "internal use" and "products whose users can't prompt Claude"
- When EFS leaves beta, and the Foundry timeline
- Whether future models will be designated. Anthropic says it will update the list; with an Opus model now included, budgeting for the next flagship to be covered is a reasonable assumption, but it is our inference
- How widespread customer pushback is; The Decoder describes objections from business customers but gives no numbers

<div class="article-callout tip">
<strong>A short checklist</strong><br/>
1. <strong>Find every ZDR surface</strong>: Console workspaces, Claude Code under Enterprise, Bedrock, Google Cloud, Foundry. No ZDR, nothing to do.<br/>
2. <strong>Check Claude Code's default model</strong> in ZDR orgs, and pin Opus 5.5 if needed.<br/>
3. <strong>Classify each product</strong> as internal/non-promptable or open-prompt, then route it to Legacy ZDR, EFS, retention or 5.5.<br/>
4. <strong>Isolate retention</strong> in a dedicated workspace if you turn it on.<br/>
5. <strong>Keep PHI away from EFS.</strong>
</div>

Related coverage: <a href="/2026-12-23-anthropic-claude-opus-sonnet-5-6/">Claude Opus 5.6 and Sonnet 5.6 launch</a> and <a href="/2026-11-11-anthropic-claude-fable-mythos-5-2/">Claude Fable 5.2 and Mythos 5.2, which carry the same 30-day retention rule</a>.

## Limits of this analysis

This guide reflects two Anthropic help center articles, the Claude Code ZDR page, the EFS developer docs and beta announcement as read on December 31, plus The Decoder's December 30 report. We did not alter settings in any live account. Contract terms vary by organization and help center pages can change without notice, so re-check the originals before acting.

<p><em>Last verified 2026-12-31</em></p>

<div class="article-callout info">
<strong>Sources (primary vs. press/analysis)</strong><br/>
· <span class="src-role">[Primary]</span> <a href="https://support.claude.com/en/articles/15425695-covered-models" target="_blank" rel="noopener">Claude Help Center — Covered Models</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://support.claude.com/en/articles/15425996-data-retention-practices-for-covered-models" target="_blank" rel="noopener">Claude Help Center — Data retention practices for Covered Models</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://code.claude.com/docs/en/zero-data-retention" target="_blank" rel="noopener">Claude Code Docs — Zero data retention</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/overview" target="_blank" rel="noopener">Claude Platform Docs — Enterprise Frontier Safeguards</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://claude.com/resources/articles/zero-data-retention-with-enterprise-frontier-safeguards" target="_blank" rel="noopener">Claude — Zero data retention with Enterprise Frontier Safeguards is now in beta (2026-11-23)</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/" target="_blank" rel="noopener">The Decoder — Anthropic limits zero data retention for businesses using Claude Opus 5.6 (2026-12-30)</a>
</div>

<div class="article-keypoints">
<ul>
<li>Opus 5.6 became a Covered Model on December 21; prompts and outputs are kept at least 30 days by default</li>
<li>Consumer plans and Enterprise chat are unaffected; ZDR organizations on the API, Claude Code and clouds are</li>
<li>Legacy ZDR survives on Opus 5.6 only for eligible internal or non-promptable use</li>
<li>EFS keeps data in your own bucket at no Anthropic charge, but it is beta and not HIPAA-eligible</li>
<li>Opus 5.5 remains available under existing ZDR terms</li>
</ul>
</div>
