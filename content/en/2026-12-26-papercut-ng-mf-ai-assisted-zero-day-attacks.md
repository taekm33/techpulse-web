---
title: "PaperCut NG/MF Under 'AI-Generated' Attack: Fix Lands Dec 28, 23:00 UTC — Pull Internet-Facing Servers Now"
summary: "PaperCut said on December 24 that complex, AI-generated multi-step attacks are being used against PaperCut NG and MF print servers. Fixed builds 26.0.8 and 25.0.15 ship at 23:00 UTC on December 28 (6 p.m. ET). Until then, the company says to block inbound internet access and check for compromise. Version 24 and older get no fix. This public-source analysis covers what admins should do before and after the release, and what is still unknown."
category: "it-news"
date: "2026-12-26"
readingTime: 6
tags: ["PaperCut", "zero-day", "security patch", "AI security", "print management", "incident response"]
---

<div class="article-tldr">
PaperCut posted an <a href="https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/" target="_blank" rel="noopener">advance security notice</a> on <strong>December 24</strong> warning that "complex AI generated multi-step attacks" are being developed and used against <strong>PaperCut NG and MF</strong>. The fixed releases, <strong>26.0.8</strong> and <strong>25.0.15</strong>, are due at <strong>23:00 UTC on Monday, December 28</strong>. Until then, PaperCut says to cut internet-facing servers off from inbound traffic. Customers on version 24 or older will not get a patch and must move to version 26.
</div>

This article is an analysis of PaperCut's notice and security press coverage. We did not reproduce the flaws or inspect any servers.

## Who needs to act

- **Admins running PaperCut NG or MF on-premises**, common in schools, universities, and enterprises that meter printing on multifunction devices.
- **Anyone exposing the admin interface to the internet**, whether through port forwarding, a firewall rule, or a reverse proxy. PaperCut says changing the port or obscuring the address does not help.
- **Teams on version 24 or earlier**, which PaperCut says it cannot technically backport fixes to.
- **Organizations thinly staffed over the holidays.** PaperCut believes the campaign was likely "deliberately timed at this time of year to take advantage of low staffing."

## What PaperCut has confirmed

<div class="article-stats">
<strong>Notice posted</strong> December 24, 2026, 4:00 p.m. AEDT (05:00 UTC)<br/>
<strong>Fix release</strong> December 28, 23:00 UTC — 6:00 p.m. ET / 3:00 p.m. PT on Dec 28; 10:00 a.m. AEDT on Dec 29<br/>
<strong>Fixed builds</strong> NG/MF 26.0.8 and 25.0.15<br/>
<strong>Not enough</strong> 26.0.7 and 25.0.14, the builds from the December 10 bulletin<br/>
<strong>No fix</strong> Version 24 and earlier<br/>
<strong>Not affected</strong> PaperCut Hive, PaperCut Pocket, Mobility Print, Print Deploy
</div>

PaperCut says it received confidential briefings from security intelligence groups and from Anthropic's security research lab. According to the notice, Anthropic's researchers spotted problematic activity, investigated, and used Claude to identify and reproduce potential exploits in a lab before reporting them under coordinated disclosure. In other words, the notice places Claude on the discovery side. It does not say which AI tools the attackers used.

The notice also warns that automated bots are reverse engineering and weaponizing fixes "within 24 to 48 hours" of release. That makes a delayed rollout after December 28 its own risk.

### Interim steps PaperCut recommends

1. Confirm whether the server is reachable from the internet, checking firewall rules, port forwards, and reverse proxies.
2. Block inbound internet access until the fix is applied. Route remote staff through a VPN.
3. Check the server for indicators of compromise.
4. Make sure EDR, SIEM, and IDS/IPS coverage is current and actually watched.
5. Book a maintenance window now.

Internal-only servers carry lower but not zero risk. PaperCut says to raise the priority where students, guests, or unmanaged devices share the network.

### Indicators of compromise to look for

- Unrecognized admin or user accounts, including accounts created and then deleted
- Unexpected admin rights changes, scan actions, Site Servers, or configuration changes
- Unknown plugin files in <code>[install dir]/server/lib-ext/</code>
- A missing, truncated, or edited <code>server.log</code>
- Unexplained service restarts
- Outbound connections from the Application Server to unfamiliar addresses

## What the press adds

<a href="https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/" target="_blank" rel="noopener">BleepingComputer</a> and <a href="https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html" target="_blank" rel="noopener">The Hacker News</a> both reported the notice on December 24 and noted that PaperCut has published no CVE IDs or victim counts for this wave. The Hacker News said it is unclear whether this campaign is linked to the August–September attacks GreyNoise tracked, which hit at least 440 instances across 48 countries.

## For US, UK, and other English-speaking admins

- **Timing**: The fix lands on the afternoon or evening of December 28 in the Americas and at 23:00 GMT in the UK. That makes an overnight or early-Tuesday patch window realistic.
- **Government advisories**: At the time of writing we did not find a new CISA, NCSC, or Canadian Cyber Centre alert specific to this December notice. Whether one has been issued is <strong>unconfirmed</strong>.
- **Education sector**: In the earlier GreyNoise campaign, education made up 204 of the 440 compromised systems, according to press reports. Whether schools are again the main target this time is <strong>unconfirmed</strong>.
- **Managed or partner-hosted deployments**: If a reseller or MSP runs your PaperCut server, ask them directly for their patch schedule. The notice does not cover partner timelines.

## Not yet known

- CVE IDs and technical details, which PaperCut says will come in a security bulletin with the release
- How many servers have been compromised, and when the activity began
- Which AI tooling the attackers used
- Whether the same group is behind the earlier campaign; PaperCut says it doesn't know
- Whether the release time will change; watch the notice for updates

<div class="article-callout tip">
<strong>A practical checklist</strong><br/>
1. <strong>Test exposure from outside today</strong>: From an external network, try the admin ports (9191/9192 by default, but confirm your own configuration). If they answer, block them at the firewall.<br/>
2. <strong>Hunt before you patch</strong>: Review admin accounts, the <code>lib-ext</code> folder, and <code>server.log</code>. If something looks wrong, isolate the server and bring in incident response before upgrading over the evidence.<br/>
3. <strong>Stage the upgrade</strong>: On 26.x or 25.x, take a backup and have the installer path ready. On 24.x or older, start the move to 26 now.<br/>
4. <strong>Patch inside the 24–48 hour window</strong>: Aim to deploy 26.0.8 or 25.0.15 within hours of release, not after the New Year.<br/>
5. <strong>Know what's out of scope</strong>: Hive, Pocket, Mobility Print, and Print Deploy are not affected by this notice.
</div>

## Limits of this analysis

This piece reflects PaperCut's notice and press coverage as checked on December 26. We did not audit any servers or test the exploit chain. Ports 9191/9192 are PaperCut's usual defaults rather than something stated in this notice. PaperCut may revise the notice before release, so re-read the original before you patch.

<p><em>Last checked 2026-12-26.</em></p>

<div class="article-callout info">
<strong>Sources (primary vs. press/analysis)</strong><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/" target="_blank" rel="noopener">PaperCut — Advance notice: NG/MF security update scheduled for Tuesday, 29 December 2026 (2026-12-24)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.papercut.com/kb/Main/security-bulletin-dec-2026/" target="_blank" rel="noopener">PaperCut — NG/MF Security Bulletin (2026-12-10)</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/" target="_blank" rel="noopener">BleepingComputer — PaperCut NG, MF servers targeted in AI-assisted zero-day attacks</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html" target="_blank" rel="noopener">The Hacker News — PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://thenextweb.com/news/papercut-print-servers-ai-attacks-anthropic-patch" target="_blank" rel="noopener">TNW — PaperCut says AI-built attacks are hitting print servers, with no fix yet</a>
</div>

<div class="article-keypoints">
<ul>
<li>PaperCut warned on Dec 24 of AI-generated, multi-step attacks against NG/MF servers</li>
<li>Fixed builds 26.0.8 and 25.0.15 ship at 23:00 UTC on Dec 28; 26.0.7 and 25.0.14 are not enough</li>
<li>Until then: block inbound internet access, hunt for compromise, confirm monitoring</li>
<li>Version 24 and older get no fix and must upgrade to 26</li>
<li>CVE IDs, victim counts, and government advisories are still unconfirmed</li>
</ul>
</div>
