---
title: "OpenSSH 10.7: ssh-keygen Now Defaults to ECDSA P-384, Not Ed25519. What Breaks and What to Check"
summary: "OpenSSH 10.7 shipped on December 28. Running ssh-keygen without -t now creates an ECDSA P-384 key instead of Ed25519, signature preferences lean toward post-quantum hybrids, and the next release will switch off finite-field Diffie-Hellman in the client and sub-384-bit ECDH in the server by default. The release also carries a record batch of fixes, many from AI-assisted reports including Anthropic's OSS scanner. This public-source analysis covers the compatibility traps and a pre-upgrade checklist."
category: "it-news"
date: "2026-12-29"
readingTime: 7
tags: ["OpenSSH", "SSH", "ssh-keygen", "security update", "post-quantum cryptography", "sysadmin"]
---

<div class="article-tldr">
<strong>OpenSSH 10.7</strong> was released on <strong>December 28, 2026</strong> (<a href="https://www.openssh.org/releasenotes.html" target="_blank" rel="noopener">release notes</a>). The change most people will trip over: <code>ssh-keygen</code> with no key type now produces <strong>ECDSA on NIST P-384</strong> rather than Ed25519. Existing keys keep working, but provisioning scripts that assume <code>id_ed25519</code> will get a different file and algorithm. The project also gave notice that its next release will disable more classical key exchange by default.
</div>

This is an analysis of the OpenSSH release notes, the announcement, the ssh-keygen manual, and press coverage. We did not install or run the new release.

## Who should care

- **Anyone who generates keys in automation**: CI runners, cloud-init or Ansible bootstrap, golden images, developer onboarding scripts. If they call <code>ssh-keygen</code> without <code>-t</code>, their output changes once 10.7 lands.
- **Teams with compliance targets**: P-384 sits in the NSA's older CNSA 1.0 suite, where Ed25519 is not approved, as <a href="https://cyberpress.org/openssh-replaces-ed25519/" target="_blank" rel="noopener">Cyber Press</a> noted. For shops that follow CNSA-style profiles the new default may line up with policy; for others it just adds a second key type to manage.
- **Heavy users of ControlMaster multiplexing and ProxyJump**: socket naming and input validation changed.
- **Admins who still reach legacy gear**: switches, BMCs, and appliances that only speak finite-field DH or P-256 ECDH are on notice for the next release.

## What changed in 10.7

<div class="article-stats">
<strong>Released</strong> December 28, 2026; announcement posted 07:25 CST (13:25 UTC)<br/>
<strong>New ssh-keygen default</strong> ECDSA, NIST P-384 (was Ed25519)<br/>
<strong>Scale</strong> More changes in the ~2.5 months since 10.6 than in all of 2025<br/>
<strong>Notable security fixes</strong> Three; the rest are described as limited-impact<br/>
<strong>Version label</strong> Portable tarball mistakenly identifies as 10.7p2; identical to 10.7p1
</div>

The OpenSSH team calls the bug-fix count "unprecedented" and credits a large number of community members and Anthropic's OSS scanner. Many recent reports, the notes say, came from AI models or were made with AI assistance. The team has also seen bugs found by AI tools later rediscovered independently by other researchers, which it reads as a sign that attackers who don't report bugs can find them too. Its response: ship releases more often instead of batching fixes.

### Key generation, before and after

| Command | Through 10.6 | From 10.7 | Default file |
|---|---|---|---|
| <code>ssh-keygen</code> (no <code>-t</code>) | Ed25519 | ECDSA P-384 | <code>~/.ssh/id_ecdsa</code> |
| <code>ssh-keygen -t ed25519</code> | Ed25519 | Ed25519 (unchanged) | <code>~/.ssh/id_ed25519</code> |
| <code>ssh-keygen -t ecdsa</code> (no <code>-b</code>) | 256-bit | 384-bit (per Cyber Press) | <code>~/.ssh/id_ecdsa</code> |
| <code>ssh-keygen -t ecdsa -b 384</code> | 384-bit | 384-bit | <code>~/.ssh/id_ecdsa</code> |

File paths come from the <a href="https://man.openbsd.org/ssh-keygen" target="_blank" rel="noopener">ssh-keygen(1) manual</a>. The <code>-t ecdsa</code> bit-size change is not spelled out in the release notes; Cyber Press reported it from the December 3 development-branch patch. The same report says existing Ed25519 keys are neither rewritten nor dropped.

### The reasoning

The release notes describe 10.7 as the project's "initial response" to growing uncertainty about classical cryptography, singling out finite-field crypto and elliptic curves over 256-bit prime fields. The plan is to move to post-quantum algorithms as fast as possible and, where that isn't practical yet, prefer classical options with a bigger security margin. Concretely, signature preference now favors the hybrids <code>ssh-mldsa44-ed25519</code> and <code>ssh-mldsa87-p384</code>, and for non-PQ key exchange <code>ecdh-sha2-nistp384</code> and <code>nistp521</code> now rank ahead of <code>curve25519-sha256</code> and <code>nistp256</code>.

Cyber Press adds two cautions: the change does not show that Ed25519 is broken, nor that P-384 can withstand a capable quantum computer. Both are classical signature schemes. It also noted that swapping a login key does not change the negotiated key exchange.

### New in 10.7

- Composite ML-DSA-87 / ECDSA P-384 signatures and certificates (<code>ssh-mldsa87-p384</code>), following draft-ietf-sshm-composite-sigs-01
- ES384 FIDO/U2F security keys (<code>sk-ecdsa-sha2-nistp384@openssh.com</code>) as a stopgap until post-quantum FIDO tokens exist
- <code>ssh-keyscan -O json</code>, which emits the banner, key-exchange proposals, negotiated algorithms, and host key per connection, aimed at Cryptography Bill of Materials (CBOM) tooling
- <code>$SSH_SCP_LEGACY_DISABLE</code> to switch off the legacy SCP/RCP protocol, and <code>ssh -Q addressfamily</code>

### The three security fixes that matter most

1. **Client use-after-free** in the non-default <code>-O proxy</code> multiplexing mode, reachable when connecting to a trusted but hostile server.
2. **Kerberos ticket substitution** in sshd. It requires an attacker on-path between the server and its KDC who also holds valid login credentials, plus specific KDC canonicalization behavior.
3. **Host impersonation via LDNS misconfiguration**, where malicious DNS could forge VerifyHostKeyDNS trust. LDNS support is now experimental and needs <code>--with-experimental-ldns</code>.

The team says the remaining security bugs have limited impact, are hard to reach in practice, or need unusual configurations. The notes reference them with identifiers beginning "ANT-2026-"; we did not find CVE IDs for these three.

## Compatibility traps when you upgrade

| Change | Who hits it | Fix |
|---|---|---|
| New ssh-keygen default | Scripts that omit <code>-t</code> | Pin <code>-t ed25519</code> or <code>-t ecdsa -b 384</code> |
| %C and %j token calculation changed | ControlPath using %C | Sockets from older clients won't match; restart the master |
| No <code>* ? [ ]</code> in command-line host or user names | Wrappers that pass patterns as arguments | Still allowed in config files; move them there |
| No shell metacharacters in multi-hop ProxyJump | Complex jump chains | Audit the strings |
| KnownHostsCommand failure is fatal | Anyone using it | Make sure the command always runs |
| Forwarded agents can't add FIDO keys or remove PKCS#11 providers | Remote security-key workflows | <code>-O allow-remote-fido</code>, <code>-O allow-remote-pkcs11</code> |
| Linux sftp-server refuses procfs | Reading /proc over SFTP | <code>-O allow-procfs</code> |

Smaller limits: ssh-agent now holds at most 2,048 identities, and authorized_keys lines are capped at 256 KiB.

## Get ready for the next release

The notes say the next release will disable finite-field Diffie-Hellman (<code>diffie-hellman-*</code>) in the client by default and disable prime-field ECDH under 384 bits in the server by default. Compression removal will start by disabling it by default in the server, and <code>scp -R</code>, already warning since 10.6, will eventually be ignored. No date is given.

A practical sequence:

1. **Inventory versions.** <code>ssh -V</code> on clients; package versions on servers and images.
2. **Pin key types** in every repo and pipeline that calls <code>ssh-keygen</code>.
3. **Find legacy peers.** Cyber Press suggests checking the <code>kex: algorithm</code> line in <code>ssh -v</code> output; at fleet scale, 10.7's <code>ssh-keyscan -O json</code> gives you the negotiated algorithms in machine-readable form.
4. **Test acceptance.** Before rolling out new ECDSA keys, confirm target servers' <code>PubkeyAcceptedAlgorithms</code> allow them.

## Regional and distribution notes

- **When you'll actually get it**: Debian, Ubuntu, RHEL and its rebuilds, Fedora, Homebrew, macOS, and Windows' bundled OpenSSH each set their own schedules, and stable distributions often backport fixes rather than ship new upstream versions. We did not confirm any vendor timelines for 10.7, so treat them as <strong>unconfirmed</strong>.
- **Government advisories**: We did not find a CISA, NCSC, or Canadian Cyber Centre advisory specific to 10.7 at the time of writing.
- **Regulated environments**: If you work under CNSA or similar profiles, the new default may reduce friction; if your tooling or HSM workflows are built around Ed25519, pin it explicitly rather than inheriting the change.

## Still unknown

- The release date of the next version, which carries the key-exchange defaults change
- Vendor and distribution rollout timing for 10.7
- CVE assignments for the three highlighted fixes
- Why the default changed: Cyber Press noted the timing follows an NSA post-quantum advisory but said that does not establish the reason

<div class="article-callout tip">
<strong>What to do now</strong><br/>
1. <strong>Generating a new key? Choose the type yourself</strong>: <code>ssh-keygen -t ed25519</code> to match existing estates, or <code>ssh-keygen -t ecdsa -b 384</code> where policy calls for P-384.<br/>
2. <strong>No need to rotate existing Ed25519 keys</strong> because of this release; support is unchanged.<br/>
3. <strong>Expect one-time multiplexing hiccups</strong> after upgrading; restart ControlMaster sessions.<br/>
4. <strong>Start the legacy-device list now</strong>, before the next release switches off older key exchange by default.
</div>

## Limits of this analysis

This piece reflects the OpenSSH release notes, the oss-security announcement, and the ssh-keygen manual as checked on December 29, plus Cyber Press's December 7 report on the development-branch change. We did not install or test 10.7. The release notes list dozens of fixes; we highlighted the ones most likely to affect operations. Read the original for the full list.

<p><em>Last verified 2026-12-29.</em></p>

<div class="article-callout info">
<strong>Sources (primary vs. press/analysis)</strong><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.openssh.org/releasenotes.html" target="_blank" rel="noopener">OpenSSH — Release Notes: OpenSSH 10.7 / 10.7p1 (2026-12-28)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://www.openwall.com/lists/oss-security/2026/12/28/5" target="_blank" rel="noopener">oss-security — Announce: OpenSSH 10.7 released (Damien Miller, 2026-12-28)</a><br/>
· <span class="src-role">[Primary]</span> <a href="https://man.openbsd.org/ssh-keygen" target="_blank" rel="noopener">OpenBSD manual — ssh-keygen(1)</a><br/>
· <span class="src-role">[Press/Analysis]</span> <a href="https://cyberpress.org/openssh-replaces-ed25519/" target="_blank" rel="noopener">Cyber Press — OpenSSH Replaces Ed25519 With ECDSA P-384 as Default SSH Key (2026-12-07)</a>
</div>

<div class="article-keypoints">
<ul>
<li>OpenSSH 10.7 shipped December 28; ssh-keygen's default key is now ECDSA P-384</li>
<li>Existing Ed25519 keys keep working; pin -t in automation to avoid surprises</li>
<li>ControlPath %C, command-line wildcards, and ProxyJump validation changed</li>
<li>Next release disables finite-field DH (client) and sub-384-bit ECDH (server) by default</li>
<li>Distribution rollout dates and CVE IDs for the top fixes are unconfirmed</li>
</ul>
</div>
