---
title: "PaperCut NG/MF 26.0.8 and 25.0.15 Are Out: 7 CVEs Behind the Chained Attacks, and What to Patch First"
summary: "PaperCut released NG/MF 26.0.8 and 25.0.15 at 23:00 UTC on December 28 and published a security bulletin listing seven CVEs, two rated 9.2 Critical under CVSS 4.0. Attacks on internet-facing servers chained up to four flaws to reach remote code execution. Version 24 and older get no fix. This public-source analysis covers which build to install, upgrade gotchas such as Release Stations, and the new indicators of compromise."
category: "it-news"
date: "2026-12-26"
readingTime: 7
tags: ["PaperCut", "zero-day", "security patch", "AI security", "print management", "incident response"]
---

<div class="article-tldr">
<strong>Updated 2026-12-29</strong>: The fix is out. PaperCut shipped <strong>NG/MF 26.0.8 and 25.0.15</strong> at <strong>23:00 UTC on December 28</strong> (6 p.m. ET, 3 p.m. PT; 10 a.m. AEDT on December 29) along with a <a href="https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/" target="_blank" rel="noopener">December 29 security bulletin</a>. The bulletin lists seven CVEs; the top two score 9.2 (Critical) on CVSS 4.0. PaperCut says attackers chained up to four of them to run code on the Application Server. If you installed 26.0.7 or 25.0.14 earlier this month, you still need to upgrade again.<br/><br/><strong>Updated 2026-12-31</strong>: PaperCut revised the bulletin at 5:10 p.m. AEDT on December 30 (06:10 UTC) with a <strong>new indicator of compromise: devices you did not add</strong>, and asks admins to check for it even if they already reviewed their servers. As of that update, PaperCut had not confirmed a subsequent wave of attacks on unpatched servers and had no further release scheduled, though it says more security updates are likely.
</div>

This is an analysis of PaperCut's own pages and earlier security press coverage. We did not reproduce the flaws or inspect any servers. It was first written on December 26 around PaperCut's advance notice and has been rewritten for the release.

## Who needs to act today

- **Every on-prem PaperCut NG or MF install**, on Windows, Linux, or macOS. PaperCut says all versions are affected.
- **Internet-facing servers first.** The confirmed attacks hit servers reachable from the internet. PaperCut's advice for multi-site operators is to start with any install that is or was publicly accessible.
- **Shops that just applied the December 10 bulletin.** 26.0.7 and 25.0.14 do not cover these issues.
- **Anyone still on 24.x or older.** There is no fix on those branches; the only route is 26.0.8.
- **Sites running Release Stations on separate computers.** These stop connecting after the upgrade unless the hardening steps from the December 10 bulletin were completed.

## What the December 29 bulletin confirms

<div class="article-stats">
<strong>Released</strong> December 28, 2026, 23:00 UTC (10:00 a.m. AEDT, December 29)<br/>
<strong>Fixed builds</strong> NG/MF 26.0.8 and 25.0.15<br/>
<strong>Attack pattern</strong> Up to four vulnerabilities chained, multiple steps, remote code execution on the Application Server<br/>
<strong>CVEs listed</strong> Seven in the bulletin table; highest CVSS 4.0 score 9.2<br/>
<strong>No fix</strong> Version 24 and earlier<br/>
<strong>Not affected</strong> PaperCut Hive, PaperCut Pocket, Mobility Print, Print Deploy
</div>

PaperCut says the fixes came out of three strands of work: analysis of a small number of attacks on public-facing servers, flaws found with help from Anthropic's Threats team, and chain analysis by Attack Delta, which also reviewed the fixes independently. Two of the seven CVEs (CVE-2026-160620 and CVE-2026-160617) are credited to "Anthropic Threats team, assisted by Claude." PaperCut also says it has not established that every listed issue was used in an attack; some came from follow-up security testing.

### Which build to install

| Current version | Install | Note |
|---|---|---|
| 26.x up to 26.0.7 | 26.0.8 | Required even if you followed the Dec 10 bulletin |
| 25.x up to 25.0.14 | 25.0.15, or move to 26.0.8 | Linux and macOS: choose 26.0.8 |
| 24.x or earlier | 26.0.8 | No fix on 24.x; check upgrade requirements first |

The Linux/macOS caveat matters: 25.0.15 contains every fix in this bulletin but not the Linux and macOS Print Provider fixes from the December 10 bulletin, so PaperCut recommends 26.0.8 or later on those platforms.

### The seven CVEs, ranked by PaperCut's score

| CVE | Issue (bulletin summary) | CVSS 4.0 | Credited to |
|---|---|---|---|
| CVE-2026-160619 | MF device integration deserializes untrusted data (Java), leading to RCE | 9.2 Critical | Aharon Shuvax |
| CVE-2026-160620 | Access rights taken from a normalized username, so a lookalike Unicode name can map to an admin | 9.2 Critical | Anthropic Threats team, assisted by Claude |
| CVE-2026-160621 | Legacy wildcard config on installs upgraded from before 22.1.1 lets unapproved card-number conversion scripts run | 7.5 High | — |
| CVE-2026-160616 | External API skips some permission checks; low-privilege users can change restricted settings | 7.1 High | Aharon Shuvax |
| CVE-2026-160617 | External API's incomplete deny list exposes sensitive config values | 7.1 High | Anthropic Threats team, assisted by Claude |
| CVE-2026-150054 | Weak token generation in the Release Station interface | 6.3 Medium | Ismail Kamran, Echo Secure |
| CVE-2026-160618 | Scan-to-folder destination not validated; files can be written anywhere the server account can write | 5.9 Medium | Aharon Shuvax |

Two discrepancies worth knowing. First, PaperCut's <a href="https://www.papercut.com/kb/Main/security-vulnerability-log/" target="_blank" rel="noopener">security vulnerability log</a> lists six IDs for December 29 and omits CVE-2026-160621, which the bulletin itself lists as "mitigated" rather than fixed; we follow the bulletin. Second, PaperCut notes that some scanner vendors published provisional severity scores before the bulletin. The scores above are PaperCut's own.

## Upgrade checklist

1. **Back up, and triage first if you suspect compromise.** PaperCut says to run incident response before changing a server you think was breached.
2. **Read the upgrade checklist.** Some security changes alter how features behave. The big one: Release Stations on separate machines will fail to connect unless you finished the December 10 Release Station hardening.
3. **Upgrade the whole estate together.** Application Server, every Site Server, and secondary print servers, all on the same release branch.
4. **Confirm the version** on the admin About page. Installers are on PaperCut's site, or use About > Version info > Check for updates.
5. **Reconnect to the internet last**, and only after upgrading, confirming the version, and checking for compromise. PaperCut's standing advice is that the server shouldn't be internet-facing at all; if it must be, it points to its Application Server hardening guide and suggests a WAF or identity-aware proxy.

### If you can't upgrade yet

- Keep inbound internet access blocked, including through reverse proxies.
- Limit internal access to trusted users and devices. Review IP restrictions at Options > Advanced > Security and Options > General > Hold/Release Queues > Allowed release station IP addresses.
- Keep endpoint and network protection current and make sure someone is actually watching the alerts.

## Indicators of compromise (expanded in the bulletin)

PaperCut asks customers to check every installation, including ones already upgraded. Installing the update does not undo an existing compromise.

- Unfamiliar accounts, names that mimic an administrator's, accounts created and quickly deleted, or unexpected admin-rights changes
- Scan actions, Site Servers, or settings your team didn't add
- Unexpected plug-ins in <code>[install dir]/server/lib-ext/</code> (most installs have no <code>*.jar</code> files there), or a missing, shortened, or altered <code>server.log</code>
- Unexplained service restarts or security alerts involving the Application Server
- <strong>Added December 30:</strong> devices you didn't add, with a random-looking name such as <code>device\devxtfuzd</code>, shown as "Development/Beta Generic Device." A device-limit-exceeded message may also appear; PaperCut calls that an early indicator that is still being verified
- <strong>New:</strong> outbound connections to unfamiliar addresses, including <code>89.124.117.240</code>
- <strong>New:</strong> log lines such as <code>created a new scan action: "Scan to Archive"</code>, <code>server "pcsite" (pcsite.local)</code>, and <code>New internal user account created via card self-registration</code>

If you find signs of compromise, PaperCut recommends securing current backups, completely wiping and rebuilding the Application Server, and restoring a clean backup from before the suspicious activity.

The December 30 revision also tempers the IP guidance. An Application Server rarely needs to open connections to unfamiliar internet addresses, so unexplained ones deserve a look, but PaperCut says not finding the listed address does not mean a server is clean. Behavioral signs such as unexpected accounts, settings, files and log entries carry more weight.

## Context from the press and PaperCut's FAQ

<a href="https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/" target="_blank" rel="noopener">BleepingComputer</a> and <a href="https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html" target="_blank" rel="noopener">The Hacker News</a> covered the December 24 advance notice. The Hacker News recalled GreyNoise's September disclosure of a campaign that began on August 31 and compromised at least 440 NG/MF instances across 48 countries, adding that it is unclear whether the two campaigns are linked. We still had not found independent coverage of the December 29 release when we checked again on December 31.

PaperCut's FAQ pushes back on the idea that the patch was held: the company says it pre-announced a fixed release time so holiday-thinned teams could prepare, because attackers can quickly diff a public fix, and AI is shrinking that window. The earlier advance notice put the risk at 24 to 48 hours after release.

## For admins in the US, UK, Canada, and Australia

- **Timing**: The 24-to-48-hour window PaperCut warned about, counted from the release, ran from 23:00 UTC on December 29 to 23:00 UTC on December 30 (6 p.m. ET / 3 p.m. PT on both days). It has passed. If a server is still unpatched, there is nothing left to wait for: upgrade now and keep it off the internet until you have.
- **Government advisories**: At the time of this update we had not confirmed a CISA, NCSC, or Canadian Cyber Centre alert for this release, or whether CISA has added any of these CVEs to its Known Exploited Vulnerabilities catalog. Treat both as <strong>unconfirmed</strong>.
- **Expired licenses or unreachable partners**: PaperCut says to contact its support team directly and keep public access blocked in the meantime.
- **Vulnerability scanners**: A version-based flag means the server needs this update, not that it was breached, according to PaperCut. Upgrading clears it.

## Still unknown

- How many servers were actually compromised; PaperCut says only "a small number" of attacks were reported
- Which AI tools the attackers used; neither PaperCut page names them
- Whether this links to the August–September campaign
- Whether a second wave follows: none confirmed as of 5:10 p.m. AEDT on December 30, and PaperCut says it is "not treating that as the end of it"
- Further security releases: none scheduled, but PaperCut calls them likely; the status line at the top of the bulletin and its Updates table record each change

<div class="article-callout tip">
<strong>A practical order of work</strong><br/>
1. <strong>Inventory versions and platforms</strong>, then map each server to 26.0.8 or 25.0.15 using the table above.<br/>
2. <strong>Check Release Station hardening</strong> before upgrading if any stations run on separate machines.<br/>
3. <strong>Upgrade internet-facing or previously exposed installs first</strong>, then everything else, including Site Servers and secondary print servers.<br/>
4. <strong>Hunt for the new IoCs</strong>, including the <code>89.124.117.240</code> address, the new log strings, and the unrecognized-device indicator added December 30, on every install.<br/>
5. <strong>Re-decide internet exposure</strong>; if it must stay, follow PaperCut's hardening guide.
</div>

## Limits of this analysis

This piece reflects PaperCut's December 29 bulletin, its advance notice, and its vulnerability log as checked on December 29, the bulletin's December 30 revision as re-read on December 31, plus press coverage from December 24–26. We did not audit any servers or test the exploit chain. CVE descriptions are condensed from the bulletin table; read the original for technical detail, and re-check it before patching because PaperCut may revise it.

<p><em>Last verified 2026-12-31 (first published 2026-12-26, updated 2026-12-29 and 2026-12-31).</em></p>

<div class="article-callout info">
<strong>Sources (primary vs. press/analysis)</strong><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/" target="_blank" rel="noopener">PaperCut — NG/MF Security Bulletin (29 Dec 2026)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/" target="_blank" rel="noopener">PaperCut — Advance notice: NG/MF security update scheduled for Tuesday, 29 December 2026 (2026-12-24)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.papercut.com/kb/Main/security-vulnerability-log/" target="_blank" rel="noopener">PaperCut — Security vulnerability log</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.papercut.com/kb/Main/security-bulletin-dec-2026/" target="_blank" rel="noopener">PaperCut — NG/MF Security Bulletin (2026-12-10)</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/" target="_blank" rel="noopener">BleepingComputer — PaperCut NG, MF servers targeted in AI-assisted zero-day attacks</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html" target="_blank" rel="noopener">The Hacker News — PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws</a>
</div>

<div class="article-keypoints">
<ul>
<li>PaperCut NG/MF 26.0.8 and 25.0.15 shipped at 23:00 UTC on December 28</li>
<li>The bulletin lists seven CVEs; two are rated 9.2 Critical on CVSS 4.0</li>
<li>26.0.7 and 25.0.14 are not enough; 24.x and older must move to 26.0.8</li>
<li>Off-box Release Stations break after upgrading unless the Dec 10 hardening is done</li>
<li>Check every install, even patched ones, for the new IoCs, including 89.124.117.240 and the unrecognized devices added on December 30</li>
</ul>
</div>
