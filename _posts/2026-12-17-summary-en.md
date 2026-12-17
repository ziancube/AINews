---
layout: post
title: "ziancube news daily · 2026-12-17 (EN)"
date: 2026-12-17
lang: en
---

{% raw %}
> From 115 items, 18 important content pieces were selected

---

**Technology News**
1. [Reported Linux privilege-escalation flaw affects kernels from v4.20 onward](#item-tech-news-1) ⭐️ 8.0/10
2. [Google launches Gemini Titanium cybersecurity model for vetted partners](#item-tech-news-2) ⭐️ 8.0/10
3. [Oracle patches 24-year-old Oracle24Shell XML DB flaw enabling pre-auth RCE](#item-tech-news-3) ⭐️ 8.0/10
4. [Jilin University teams report 270 K superconductivity in high-pressure hydrides](#item-tech-news-4) ⭐️ 8.0/10
5. [llama.cpp v1.2.0 adds service mode, new models, and API changes](#item-tech-news-5) ⭐️ 7.0/10
6. [llama.cpp b13372 adds persistent disk prompt cache to server](#item-tech-news-6) ⭐️ 7.0/10
7. [iOS camera permission bypass CVE-2026-86990 patched in iOS 27.2, 26.7.2, 18.7.11](#item-tech-news-7) ⭐️ 7.0/10
8. [Anna&\#x27;s Archive Appears to End, Prompting Preservation Debate](#item-tech-news-8) ⭐️ 7.0/10
9. [Fast.ai essay on AI and problem finding draws debate](#item-tech-news-9) ⭐️ 7.0/10
10. [Canada&\#x27;s Bill C-22 prompts Windscribe exit over surveillance powers](#item-tech-news-10) ⭐️ 7.0/10
11. [PHP prepares critical security release with few details](#item-tech-news-11) ⭐️ 7.0/10
12. [Google announces Gemini Live 1 and Gemini Live Duplex 1 voice models](#item-tech-news-12) ⭐️ 7.0/10
13. [Further theorems beyond Alpöge–Anon–Claude&\#x27;s 41 draw LLM debate](#item-tech-news-13) ⭐️ 7.0/10
14. [Opensky, an open-source OpenAI Skydive alternative, debated](#item-tech-news-14) ⭐️ 7.0/10
15. [Redis confirms 8.4 MB backup breach across 26 customer databases](#item-tech-news-15) ⭐️ 7.0/10
16. [Cloudflare releases OIDC bindings that keep tokens out of Workers](#item-tech-news-16) ⭐️ 7.0/10
17. [Apple and Micron agree $8.5B U.S. LPDDR5X modem memory deal](#item-tech-news-17) ⭐️ 7.0/10
18. [Four US states sue AI firms, seeking mandatory safety oversight](#item-tech-news-18) ⭐️ 7.0/10

---

## Technology News

<a id="item-tech-news-1"></a>
### [Reported Linux privilege-escalation flaw affects kernels from v4.20 onward](https://seclists.org/oss-sec/2026/q4/1214) ⭐️ 8.0/10

A reported Linux local privilege-escalation vulnerability affects users of kernels from v4.20 onward, according to the oss-sec posting. Community discussion says a proof-of-concept works out of the box, no fixed kernel release is available yet, and virtually every recent Linux system is affected; Android is said not to be affected because it does not typically enable kTLS. The supplied item does not include a CVE identifier, root-cause details, or an upstream fix timeline, so the full scope remains unconfirmed.

hackernews · MarcScott · Dec 17, 00:04 · [Discussion](https://news.ycombinator.com/item?id=50928210)

**「Background」** kTLS is the Linux kernel subsystem that handles TLS encryption for programs, allowing encrypted socket traffic to be processed in kernel space rather than entirely in user space. The reported flaw, tracked as CVE-2026-145930 and nicknamed “Dirty Wrap,” lets an unprivileged local user overwrite the page cache—the kernel’s in-memory copy of file data—for files they can otherwise only read; corrupting that cache is what turns a read-only file into a path to root.

**「Exposure and remediation」** Any unprivileged local account on an affected kernel can become root by using kTLS to overwrite the page cache of a file it can read, so operators should apply updated kernels as soon as their distribution provides them and, until then, treat local shell access as equivalent to root. The oss-sec advisory names CVE-2026-145930; one report says fixes have reached supported stable kernels, while the supplied discussion says no fixed kernel release was available yet.

**「Community discussion」** Commenters debated why so many exploits originate in the network stack, with one arguing that components such as kTLS should not be able to change write permissions on read-only page cache and another noting that Android does not typically enable kTLS. One commenter called the credit timeline odd and stressed that a working proof-of-concept exists with no kernel release yet, while another said a reboot would both &quot;fix su&quot; and destroy evidence because &quot;nothing touches disk.&quot;

<details><summary>References</summary>
<ul>
<li><a href="https://seclists.org/oss-sec/2026/q4/1214">oss - sec : CVE- 2026 -145930 &quot;Dirty Wrap&quot;: Linux privilege escalation ...</a></li>
<li><a href="https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html">New Linux &#x27;Dirty Wrap&#x27; Exploit Lets Unprivileged Users Gain Root...</a></li>
<li><a href="https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html">New Linux &#x27;Dirty Wrap&#x27; Exploit Lets Unprivileged Users Gain Root...</a></li>
<li><a href="https://seclists.org/oss-sec/2026/q4/1214">oss-sec: CVE - 2026 -145930 &quot;Dirty Wrap&quot;: Linux privilege escalation ...</a></li>

</ul>
</details>

**Tags**: `#linux-kernel`, `#privilege-escalation`, `#vulnerability`, `#exploit`, `#security`

---

<a id="item-tech-news-2"></a>
### [Google launches Gemini Titanium cybersecurity model for vetted partners](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) ⭐️ 8.0/10

Google announced Gemini Titanium, a frontier cybersecurity model it says delivers state-of-the-art defensive performance, and is limiting it to vetted partners through a new Fairwind Beacon tier in the Fairwind Program. The model is already being deployed to some internal teams and tested with Wiz, Mandiant, and Google&\#x27;s security operations teams. In early testing, Google says five groups of security researchers used it to find and report more than 100 zero-day vulnerabilities within 48 hours, and the findings are being handled through responsible disclosure.

telegram · Google AI Blog · Dec 17, 01:38

**「Background」** Gemini Titanium is offered through Google&\#x27;s Fairwind Program, which Google describes as a limited-access initiative for governments and trusted partners to use its cyber-defense tools. Google says the program is aimed at high-priority defenders such as critical-infrastructure operators, healthcare providers, and allied security teams, who receive access before new threats arrive.

**「Impact」** Access is gated by additional review: only approved partners can use Gemini Titanium, so organizations outside that set have no announced route to the model yet. Because the early zero-days are in responsible disclosure, affected vendors may receive reports before public details, while defenders outside the program cannot independently test the claimed performance.

<details><summary>References</summary>
<ul>
<li><a href="https://deepmind.google/fairwind-program/">The Fairwind Program: Gemini Cyber Models for Defenders ...</a></li>
<li><a href="https://blog.google/innovation-and-ai/technology/safety-security/fairwind-program/">Google’s Fairwind Program: Cyber defense tools for trusted ...</a></li>

</ul>
</details>

**Tags**: `#cybersecurity`, `#Google Gemini`, `#AI models`, `#vulnerability discovery`, `#responsible disclosure`

---

<a id="item-tech-news-3"></a>
### [Oracle patches 24-year-old Oracle24Shell XML DB flaw enabling pre-auth RCE](https://thehackernews.com/2026/12/24-year-old-oracle24shell-database-flaw.html) ⭐️ 8.0/10

Oracle fixed CVE-2026-127507, a CVSS 9.8 vulnerability nicknamed Oracle24Shell in its XML DB component, in the December Critical Patch Update. The source says the flaw went unnoticed for about 24 years and allows unauthenticated remote command execution via an integer underflow and out-of-bounds write when HTTP authentication headers are parsed; it can be triggered through the default port 1521 database listener and may leave no normal failed-login audit record. Affected releases are 19.3 through 19.32, 21.3 through 21.24, and 23.4.0 through 23.26.3, including Free; security teams cited in the report say 19c and 23ai should move to 19.33 and 23.26.4 or later, while 21c requires the December patch. No in-the-wild exploitation has been confirmed, but technical analysis and third-party exploit code are circulating, and unsupported old versions such as 9.2 and 10.2 share the underlying defect without regular patches.

telegram · zaihuapd · Dec 16, 16:25

**「Background」** Oracle XML DB is the Oracle Database component that handles XML content and HTTP/HTTPS access; CVE-2026-127507 lies in its parsing of HTTP authentication headers, so an unauthenticated network request can reach the database through that component. Oracle fixed the flaw in its monthly security update, the December Critical Patch Update, which is the supported channel for patching current database releases.

**「Patch and network exposure both matter」** Administrators running 19c, 21c, or 23ai need to reach the fixed levels — 19.33 or later, 23.26.4 or later, or the December patch for 21c — and restrict who can reach the 1521 listener, since the flaw can be triggered through the database listener as well as the web interface. Working exploit code is already circulating: a public proof-of-concept targets Oracle Database Free 23.26.3 on x86-64 Linux, exercising a 16-bit length underflow in the \`qmhParseAuth\` Authorization parser that yields a single-byte NUL out-of-bounds write, and one exploit index lists five known exploits for the CVE. Tenable classifies the flaw as easily exploitable by an unauthenticated attacker with network access via HTTPS, so exposed systems should be treated as urgent rather than waiting for evidence of in-the-wild use.

<details><summary>References</summary>
<ul>
<li><a href="https://www.tenable.com/cve/CVE-2026-127507">CVE - 2026 - 127507 | Tenable</a></li>
<li><a href="https://thehackernews.com/2026/12/24-year-old-oracle24shell-database-flaw.html">24-Year-Old Oracle 24 Shell Database Flaw Lets Attackers Run Server...</a></li>
<li><a href="https://www.tenable.com/cve/CVE-2026-127507">CVE - 2026 - 127507 | Tenable</a></li>
<li><a href="https://github.com/dinosn/CVE-2026-127507">GitHub - dinosn/ CVE - 2026 - 127507 : CVE - 2026 - 127507 Oracle 24 Shell ...</a></li>
<li><a href="https://sploitus.com/cve/CVE-2026-127507">5 known exploits for CVE - 2026 - 127507</a></li>

</ul>
</details>

**Tags**: `#Oracle`, `#database security`, `#remote code execution`, `#CVE-2026-127507`, `#patching`

---

<a id="item-tech-news-4"></a>
### [Jilin University teams report 270 K superconductivity in high-pressure hydrides](https://www.xinhuanet.com/20261217/2eee38d54bd64f7abce21375099ad03b/c.html?hl=zh-CN) ⭐️ 8.0/10

Two independent teams at Jilin University&\#x27;s School of Physics have observed superconductivity at 270 K and above in high-pressure hydrogen-rich compounds, a new transition-temperature record, with both papers published simultaneously in Nature. Liu Guangtao&\#x27;s team prepared cage-like LaSc₂H₂₄ under high pressure and repeatedly observed the above-270 K transition across more than ten samples; Huang Xiaoli&\#x27;s team confirmed 270 K-and-above superconductivity in a cubic La-Sc-H system. Huang&\#x27;s team also reported that substituting deuterium for hydrogen lowered the transition temperature by about 72 K, supporting the role of hydrogen vibrations; the results remain high-pressure observations, not a demonstration of ambient-pressure superconductivity.

telegram · zaihuapd · Dec 17, 00:46

**「Background」** Superconductivity is a state in which a material conducts electricity with zero resistance below a transition temperature; raising that temperature is a central goal because it could reduce the cooling required for superconducting applications. Hydrogen-rich compounds are studied under high pressure because hydrogen&\#x27;s light mass and vibrations are closely tied to their superconducting behavior, a link probed here through hydrogen-deuterium substitution.

**「Pressure remains the binding constraint」** The 270 K transition in LaSc₂H₂₄ was measured only at pressures of 195–268 GPa, so anyone attempting to build on the result must reproduce the samples inside high-pressure apparatus rather than treat it as an ambient-pressure room-temperature superconductor. Groups planning follow-up experiments or applications should therefore budget for diamond-anvil-cell-scale equipment and sample volumes, since the reported critical temperature is tied to those extreme conditions.

<details><summary>References</summary>
<ul>
<li><a href="https://www.nature.com/articles/s41586-026-11438-y">Evidence for superconductivity above 270 K in pressurized ...</a></li>
<li><a href="https://timesofinnovation.com/articles/superconductivity-crosses-270-k-in-pressurized-lanthanum-scandium-hydride">LaSc₂H₂₄ Superconducts Above 270 K Under Extreme Pressure</a></li>

</ul>
</details>

**Tags**: `#superconductivity`, `#hydrogen-rich compounds`, `#materials science`, `#high-pressure physics`, `#Nature papers`

---

<a id="item-tech-news-5"></a>
### [llama.cpp v1.2.0 adds service mode, new models, and API changes](https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0) ⭐️ 7.0/10

llama.cpp v1.2.0 has been released with llama-server service mode controlled through \`--service-sock\`, the \`llama service\` commands, and \`/service/\*\` routes, plus \`/models/unload?wait=1\`. The release adds model support for clef-2, Cohere Transcribe 2.0, NVIDIA Nemotron 3.5 Decision 8B BF16, and DSpark drafts for Spark 2.5, renames Kolibri to Bienenelfe, and updates ggml to v1.3.0. It also expands MoE caching with in-graph expert lookup, pipelined direct I/O, and reuse of prefill scratch space during decode, and moves multi-modal image decoding to Wuffs. API changes include \`llama\_model\_n\_layer\_swa\(\)\`, \`llama\_detokenize\(\)\` returning \`INT32\_MIN\` on overflow, and deprecation of \`--ui-agent\`.

github · github-actions\[bot\] · Dec 16, 10:52

**「Background」** llama.cpp ships its inference engine alongside \`llama-server\`, which exposes model APIs such as \`/v1/responses\`, \`/embeddings\`, and an Anthropic-compatible endpoint. This release also bumps the project&\#x27;s underlying \`ggml\` tensor library to v1.3.0.

**「Impact」** Server operators gain a Unix-socket control path and a wait-capable model unload endpoint, while code calling \`llama\_detokenize\(\)\` must now treat \`INT32\_MIN\` as an overflow signal. Existing \`--ui-agent\` configurations are ignored because browser tools and MCP work on any llama-server.

**Tags**: `#llama.cpp`, `#LLM inference`, `#open source`, `#release notes`, `#API changes`

---

<a id="item-tech-news-6"></a>
### [llama.cpp b13372 adds persistent disk prompt cache to server](https://github.com/ggml-org/llama.cpp/releases/tag/b13372) ⭐️ 7.0/10

llama.cpp release b13372 implements a persistent disk cache in its server for prompt and state reuse. The cache validates stored files, skips short prompts, limits checkpoints, separates entries by draft context, and evicts entries only after a successful save; disk-cache operations are skipped when locking fails. The slot scheduler now checks known disk entries alongside RAM states and reads a cache file only when it gains more than --cache-disk-min-tokens tokens over the slot or RAM cache. The patch also adds llama\_state\_seq\_compat\_id and keeps the last user checkpoint across tool calls.

github · github-actions\[bot\] · Dec 16, 12:39

**「Existing server cache」** llama.cpp&\#x27;s server already reused prompt state through in-memory slot caches, with the scheduler comparing candidate slots by similarity before deciding whether to recompute. This release adds a disk-backed layer for prompt and state checkpoints and extends the scheduler&\#x27;s lookup beyond RAM; a disk entry is read only when it saves more than --cache-disk-min-tokens tokens over the slot or RAM cache.

**「Impact」** For repeated requests with shared prompt prefixes, the server can reuse saved state from disk across server runs instead of reprocessing those tokens. The --cache-disk-min-tokens threshold prevents a new chat from reading a large cached state for only a few additional matching tokens, and cache operations may be skipped when locking fails.

**Tags**: `#llama.cpp`, `#LLM inference`, `#caching`, `#open source`, `#server`

---

<a id="item-tech-news-7"></a>
### [iOS camera permission bypass CVE-2026-86990 patched in iOS 27.2, 26.7.2, 18.7.11](https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/) ⭐️ 7.0/10

A technical report describes CVE-2026-86990, an iOS camera-permission bypass in which tapping &quot;Don&\#x27;t Allow&quot; did not reliably stop an app from accessing the camera. According to a commenter quoting the article, Apple fixed the issue on 26 October 2026 in iOS and iPadOS 27.2, 26.7.2 and 18.7.11, macOS 27.2 and 26.7.2, and visionOS 27.2. The report itself was not supplied here, so the affected app, the exploit mechanism, and the conditions required to trigger the bypass remain unverified.

hackernews · MrFinch · Dec 16, 19:19 · [Discussion](https://news.ycombinator.com/item?id=50924548)

**「Background」** Apple&\#x27;s camera permission prompt is intended to stop apps without authorization from invoking camera capture APIs. The CVE record for CVE-2026-86990, reported by Apple on 26 October 2026, describes the impact as a malicious app being able to access the camera without user permission on iOS, iPadOS, macOS, and visionOS.

**「Update to patched versions」** Anyone running iOS, iPadOS, macOS, or visionOS builds earlier than the fixed releases carries a camera component that third-party apps can reach while bypassing the normal permission prompt, so installing the 26 October 2026 updates \(iOS/iPadOS 27.2, 26.7.2, 18.7.11; macOS 27.2 and 26.7.2; visionOS 27.2\) is the concrete mitigation. The flaw carries a CVSS score of 5.1, an EPSS score below 1%, and is not listed in CISA&\#x27;s KEV catalog, so it has not been treated as an actively exploited, emergency-patch issue.

**「Community discussion」** A commenter who says they worked on Apple&\#x27;s FaceTime team claims the green camera indicator was controlled by the privileged process using the camera rather than enforced in hardware, which they suggest could explain how camera access escaped a visible warning; another commenter says the indicator only became hardware-enforced on iPhone 18 and Duo. Other commenters report unrelated-looking permission surprises, including apps appearing to know their location despite no location access and the Amazon app opening after they tapped &quot;Don&\#x27;t Allow.&quot;

<details><summary>References</summary>
<ul>
<li><a href="https://vulners.com/cve/CVE-2026-86990">CVE - 2026 - 86990 - vulnerability database | Vulners.com</a></li>
<li><a href="https://app.opencve.io/cve/CVE-2026-86990">CVE-2026-86990 - Vulnerability Details - OpenCVE</a></li>
<li><a href="https://vuldb.com/cve/CVE-2026-86990">CVE-2026-86990 in iOS - vuldb.com</a></li>

</ul>
</details>

**Tags**: `#iOS security`, `#camera permissions`, `#CVE-2026-86990`, `#privacy`, `#Apple`

---

<a id="item-tech-news-8"></a>
### [Anna&\#x27;s Archive Appears to End, Prompting Preservation Debate](https://annas-archive.gl/) ⭐️ 7.0/10

Anna&\#x27;s Archive, the shadow-library service used for access to large book and research collections, appeared to be at its end in a Hacker News post that drew 2,442 points and 588 comments. The item supplied no official statement or primary source content, so the scope and permanence of the closure remain unconfirmed. Discussion focused on whether the collections survive through torrents and mirrors, with one commenter reporting an approximately €11,000 server setup with 18 22TB drives used to download and seed archives.

hackernews · Lobsters · Dec 16, 18:58 · [Discussion](https://news.ycombinator.com/item?id=50924202)

**「Background」** Anna&\#x27;s Archive did not start as an original book collection: it launched as a search engine that surfaced results from established shadow libraries, initially Z-Library and Library Genesis, and positioned itself as a unified index over their holdings. That aggregator role explains why its disappearance affects access to material that individual libraries had assembled separately.

**「Access and preservation」** Users and researchers who depended on Anna&\#x27;s Archive&\#x27;s centralized search and download service must now rely on volunteer-held torrent backups, which the team says contain most of the collection, and on alternative shadow libraries. The reported loss of server and data access leaves the team focused on long-term preservation rather than operating the service.

**「Community discussion」** Commenters debated whether informal access systems are an inevitable response to exclusion, with one invoking David Graeber, while others concentrated on preservation: one said too few people seed the torrents and that poor categorization discouraged participation, and another reported spending about €11,000 on server hardware to host copies. A separate commenter questioned why backups and mirrors were not available and recommended Open Slum as an alternative for Z-Library and LibGen material.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Anna&#x27;s_Archive">Anna &#x27; s Archive - Wikipedia</a></li>
<li><a href="https://cyberinsider.com/annas-archive-shuts-down-following-suspected-enforcement-action/">Anna’s Archive shuts down following suspected enforcement ...</a></li>
<li><a href="https://news.lavx.hu/article/anna-s-archive-announces-shutdown-after-enforcement-action-locks-out-servers">Anna&#x27;s Archive announces shutdown after enforcement action ...</a></li>

</ul>
</details>

**Tags**: `#digital preservation`, `#shadow libraries`, `#copyright`, `#open access`, `#community discussion`

---

<a id="item-tech-news-9"></a>
### [Fast.ai essay on AI and problem finding draws debate](https://www.fast.ai/posts/2026-12-09-problem-finding/) ⭐️ 7.0/10

A fast.ai essay on problem finding—how people identify which problems to solve—has sparked Hacker News debate about whether AI complements or undermines decades of research on effective problem solving. No new product, policy, or measured capability was announced; the piece is an argument about human guidance and AI&\#x27;s role. Commenters dispute the framing, with one arguing the essay&\#x27;s title reverses its actual claim that AI neglects this research rather than eroding it.

hackernews · eigenBasis · Dec 16, 16:23 · [Discussion](https://news.ycombinator.com/item?id=50921804)

**「Background」** The essay draws on more than 50 years of research into problem solving in biology, art and industrial design, including a design study in which students had one hour and 27 objects to produce a sketch. Its framing turns on problem finding—identifying which problem is worth solving—rather than only executing a task already defined, which the essay argues is at odds with how current AI models are trained and used.

**「Community Discussion」** gavmor argues the essay actually claims AI neglects, rather than erodes, decades of problem-solving research, while iainmerrick contends AI still needs human guidance to identify the right problem but is a strong tool once that work is done. raincole highlights the essay&\#x27;s design study, in which students given an hour and 27 objects split between quick arrangement and much longer exploration, including up to 50 minutes of switching and restarting.

<details><summary>References</summary>
<ul>
<li><a href="https://www.fast.ai/posts/2026-12-09-problem-finding/">AI Undermines Decades of Research on Effective Problem Solving ...</a></li>

</ul>
</details>

**Tags**: `#AI problem solving`, `#problem finding`, `#human-AI collaboration`, `#design research`, `#AI limitations`

---

<a id="item-tech-news-10"></a>
### [Canada&\#x27;s Bill C-22 prompts Windscribe exit over surveillance powers](https://news.ycombinator.com/item?id=50927980) ⭐️ 7.0/10

According to a Hacker News post citing the Canadian Civil Liberties Association, Canada has passed Bill C-22, which would let the government order any digital service—messaging apps, smart-home devices, laptops, or phones—to build surveillance capabilities into its products without judicial authorization. The alleged obligations could require companies to track every person’s location, contacts, and app usage and retain the data for up to six months, and they could be imposed in secret. The post says all opposition parties opposed the bill, while Canadian VPN provider Windscribe announced it will not comply and is pulling out of Canada. The item is an advocacy post that relies on CCLA and Windscribe claims and does not independently verify the bill’s text, scope, or enactment status.

hackernews · slopinthebag · Dec 16, 23:44

**「Legislative context」** Bill C-22 was tabled in March 2026 and, according to ID Times, had passed the House of Commons and was awaiting Senate action — a stage the Hacker News post describes as already &quot;passed,&quot; so the exact status at the time of writing is not fully settled in the supplied material. HyperSinc reports that Signal, Windscribe and NordVPN all warned within 48 hours that they would leave Canada over the bill&\#x27;s backdoor requirements, and notes that Windscribe&\#x27;s move is more than a server relocation because a Canadian-domiciled firm must change its legal domicile. The surveillance obligations themselves are set out in the Canadian Civil Liberties Association alert linked from the post, which alleges that orders could be imposed in secret and without judicial authorization.

**「Impact」** Windscribe&\#x27;s departure is more than a gesture: because a Canada-domiciled VPN cannot simply relocate a server, it must move its legal domicile, so its Canadian users should expect changes to service terms and to which jurisdiction their data falls under. The same obligations have already drawn Senate testimony from Meta that Bill C-22 would make end-to-end encryption technically impossible, alongside warnings from Signal and Tailscale, so users of encrypted messaging and VPN products in Canada face losing access to those services rather than seeing them shipped with weakened encryption. Windscribe has also warned that the bill could force providers to collect identifying user logs.

**「Community discussion」** In comments, Windscribe’s Yegor said C-22 was tabled in March and moved through the House and Senate with little media or public attention, urging readers to follow legislation early. Other commenters argued that mandated access systems create an attack surface, citing a claim that Salt Typhoon entered AT&amp;T and Verizon through CALEA wiretap systems, and predicted that the worst parts of the bill will face Charter challenges under Section 8; one said they contacted their MP and received no response.

<details><summary>References</summary>
<ul>
<li><a href="https://id-times.com/news/canadians-are-running-out-of-time-to-oppose-bill-c-22/">Canadians Are Running Out Of Time To Oppose Bill C - 22 - ID Times</a></li>
<li><a href="https://hypersinc.com/article/canadas-tech-exodus-vpn-giants-join-signal-in-threatening-to-leave-1779447689375">Canada &#x27;s Tech Exodus: VPN Giants Join Signal in... — HyperSinc</a></li>
<li><a href="https://hypersinc.com/article/canadas-tech-exodus-vpn-giants-join-signal-in-threatening-to-leave-1779447689375">Canada &#x27;s Tech Exodus: VPN Giants Join Signal in... — HyperSinc</a></li>
<li><a href="https://www.techradar.com/vpn/vpn-privacy-security/meta-warns-it-may-pull-encrypted-services-from-canada-over-controversial-bill-c-22">Meta warns it may pull encrypted services from Canada ... | TechRadar</a></li>
<li><a href="https://menafn.com/1111131735/Yanik-Guillemette-Bill-C-22-Could-Trigger-A-Canadian-Tech-Exodus-As-AI-Cloud-And-Cybersecurity-Companies-Reevaluate-Canada">Yanik Guillemette: Bill C - 22 Could Trigger A Canadian Tech Exodus...</a></li>

</ul>
</details>

**Tags**: `#privacy`, `#surveillance`, `#canada`, `#tech-policy`, `#vpn`

---

<a id="item-tech-news-11"></a>
### [PHP prepares critical security release with few details](https://www.php.net/archive/2026.php) ⭐️ 7.0/10

A critical PHP security release is upcoming, according to the PHP.net archive listing. The supplied item does not name affected PHP versions, describe the vulnerabilities, or specify the release version. The warning is aimed at teams running PHP-based services, who may need to schedule patching around the release.

hackernews · xd · Dec 16, 19:56 · [Discussion](https://news.ycombinator.com/item?id=50925121)

**「Why a PHP security release cascades」** PHP ships security fixes as point releases of the runtime itself, so a critical advisory means replacing PHP on each affected host rather than patching a single application dependency; the advisory for this cycle names CVE-2026-109618 and CVE-2026-109619, unauthenticated remote code execution flaws affecting PHP 8.5, and states that no complete mitigations exist, making an update the only safe option. A cPanel advisory records an earlier critical PHP security release on 18 November 2026, roughly a month before this one, which is the cadence behind complaints about repeated emergency upgrades and slow downstream packaging.

**「Impact」** Operators may need to reconcile the upstream PHP fix with distribution packages and container images, since those channels can publish at different times. A commenter reports slow Ubuntu security updates and unclear communication from Nextcloud&\#x27;s official Docker image about when PHP fixes arrive.

**「Community discussion」** mort96 describes self-hosting fatigue from repeated critical PHP releases, citing slow Ubuntu security updates and unclear timing for Nextcloud&\#x27;s Docker image. wnevets notes that issues rated critical require non-default configuration or uncommon setups, while GrayHerring asks how many organizations failed to mitigate the previous critical release.

<details><summary>References</summary>
<ul>
<li><a href="https://www.php.net/">PHP</a></li>
<li><a href="https://support.cpanel.net/hc/en-us/articles/45318707938455-CVE-2026-137702-Vulnerability-GCVE-25-2026-11-82-1-Out-of-bounds-write-in-Exim-message-header-decoding">CVE- 2026 -137702 - Vulnerability GCVE-25- 2026 -11-82...</a></li>

</ul>
</details>

**Tags**: `#PHP`, `#security`, `#vulnerability`, `#open source`, `#runtime`

---

<a id="item-tech-news-12"></a>
### [Google announces Gemini Live 1 and Gemini Live Duplex 1 voice models](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/) ⭐️ 7.0/10

Google announced Gemini Live 1 for production voice agents and Gemini Live Duplex 1 for experimental real-time duplex agents, with access through Google AI Studio and the Gemini API. Gemini Live 1 \(gemini-live-1\) is positioned for upgrading production voice agents, while Gemini Live Duplex 1 \(gemini-live-duplex-1\) can be built over WebRTC and WebSocket via the Live Interactions API and includes async tool calling and Google Search grounding. Google also pointed developers to comparison documentation and pricing; the supplied material does not include independent performance results.

hackernews · acossta · Dec 16, 20:07 · [Discussion](https://news.ycombinator.com/item?id=50925298)

**「Background」** Gemini Live Duplex 1 is Google&\#x27;s full-duplex audio-visual model: it is built to listen, see, and speak at the same time rather than wait for a turn, is primarily optimized for English, and supports 2,000+ voices; a Google DeepMind model card lists Gemini 3 Pro as its primary base with extended capabilities from Gemini 4 Hydrogen. Horizon&\#x27;s December 15 digest had reported that Gemini Live was part of a consumer Gemini agent rollout with persistent, proactive chats in Australia, Canada, South Korea, and the United States. The new release moves that live-voice capability into developer-facing APIs, with gemini-live-1 positioned for production voice agents and gemini-live-duplex-1 for experimental real-time duplex agents.

**「Upgrade and language caveats」** Teams moving production voice agents from Gemini 4 Live or Gemini 3.8 Live to Gemini Live 1 are following a recommended upgrade path, but should test non-English flows before switching: Duplex 1 is primarily optimized for English, and its model card warns that performance, consistency, and voice quality may vary in other languages. Extended-capability use may also consume more tokens, so cost testing is needed.

**「Community discussion」** Commenters reported mixed early experiences: one said audio in the Duplex model lagged behind the on-screen transcript after a couple of minutes and speculated it was an AI Studio UI problem, while another demonstrated Gemini Live 1 talking to itself when used with speakers and a microphone. A separate commenter said a short trial of Gemini Live 1 seemed good.

<details><summary>References</summary>
<ul>
<li><a href="https://9to5google.com/2026/12/14/gemini-app-agent/">2026-12-15 — Google rolls out Gemini agent with persistent, proactive chats in four countries</a></li>
<li><a href="https://deepmind.google/models/model-cards/gemini-live-duplex-1/">Gemini Live Duplex 1 - Model Card — Google DeepMind</a></li>
<li><a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/">Gemini Live 1 and Gemini Live Duplex 1</a></li>
<li><a href="https://deepmind.google/models/model-cards/gemini-live-duplex-1/">Gemini Live Duplex 1 - Model Card — Google DeepMind</a></li>
<li><a href="https://theresanaiforthat.com/model/gemini-live-1/">Gemini Live 1 | AI Model | There&#x27;s An AI For That</a></li>

</ul>
</details>

**Tags**: `#Gemini`, `#voice agents`, `#real-time AI`, `#developer APIs`, `#Google`

---

<a id="item-tech-news-13"></a>
### [Further theorems beyond Alpöge–Anon–Claude&\#x27;s 41 draw LLM debate](https://math.mit.edu/~drew/alpoge-anon-claude/further/index.html) ⭐️ 7.0/10

A follow-up page hosted at MIT lists further theorems beyond the 41 associated with Alpöge–Anon–Claude. The supplied item contains no theorem text, proof details, authorship information, or verification status, so it does not establish whether the additions are new results or how they were produced. Readers tracking AI-assisted mathematics therefore have a pointer to additional claims, not a self-contained technical report.

hackernews · throwway262515 · Dec 16, 19:15 · [Discussion](https://news.ycombinator.com/item?id=50924467)

**「Background」** Horizon&\#x27;s earlier digest reported that the Alpöge–Anon–Claude project was released as 41 Lean files, and that a verification page said Sutherland&\#x27;s checks passed for all 41 statements. That verified set is the baseline against which the follow-up page presents additional theorems outside the original 41.

**「Impact」** For readers comparing this follow-up with the original 41, the count of additional theorems is not usable evidence on its own; proof text and verification details would be needed before the results can be assessed.

**「Community discussion」** Commenters debated whether LLMs are predicting results or only solving existing problems: one claimed a model had anticipated several of the follow-up theorems, while another relayed Terence Tao&\#x27;s analogy that a machine-produced punchline still requires understanding the setup. Others noted that enormous constants are common in pure-mathematics proofs and that computational verification is central to such workflows.

<details><summary>References</summary>
<ul>
<li><a href="https://math.mit.edu/~drew/alpoge-anon-claude/index.html">Verification of the Alpöge – Anonymous – Claude Lean proofs</a></li>
<li><a href="https://sysnote.net/news/alpoge-s-abc-and-vojta-lean-proofs-pass-sutherland-s-checks-for-all-41-statement">Alpöge &#x27;s abc and Vojta Lean proofs pass... — sysnote</a></li>

</ul>
</details>

**Tags**: `#AI for mathematics`, `#theorem proving`, `#LLMs`, `#research`, `#mathematical discovery`

---

<a id="item-tech-news-14"></a>
### [Opensky, an open-source OpenAI Skydive alternative, debated](https://github.com/saadkamal/opensky) ⭐️ 7.0/10

Opensky is a GitHub project presented as an open-source alternative to OpenAI Skydive, with commenters pointing to local speech-recognition and accessibility workflows as its main appeal. One commenter said the repository had 356 commits in about two days from multiple contributors, while also questioning whether the code quality would hold up. Another commenter said the demo was sped up: the documentation described a 73-second run, but the video was 33 seconds and the voice was dubbed in later. Commenters also noted that millisecond latency figures apply to transcription, while the workflow steps remain sequential, so real performance is not established by the supplied evidence.

hackernews · alfanick · Dec 16, 15:19 · [Discussion](https://news.ycombinator.com/item?id=50920909)

**「Background」** OpenAI&\#x27;s Skydive lets ChatGPT see and operate a Mac in real time, accepting typed or voice instructions while the user guides it. Horizon&\#x27;s Dec. 15 digest reported that OpenAI was rolling out Skydive with claims of a 17x speedup on GPT-6.1 Terra and OSWorld 2.1 tasks taking about 2 minutes versus 11 minutes previously; those are vendor claims, not independently measured results.

**「Local inference trade-off」** Users who object to handing device data to a cloud provider can use the offline path the repository describes — running with Ollama and Whisper instead of ChatGPT or Gemini Live — with builds listed for macOS, Windows, and Linux. That option shifts the setup burden onto the user, who must configure local models rather than relying on a hosted provider. Commenters also caution that millisecond transcription figures do not make the pipeline parallel, so end-to-end responsiveness in real use may lag what the sped-up demos suggest.

**「Community Discussion」** Commenters saw value in a local-inference option because Skydive-style tools can require giving an LLM provider access to device data, but they did not agree on how much the rapid commit pace proves. The most concrete criticism was that the demo was sped up and that latency claims cover transcription rather than the sequential steps.

<details><summary>References</summary>
<ul>
<li><a href="https://openai.com/index/meet-skydive/">Meet Skydive | OpenAI</a></li>
<li><a href="https://github.com/saadkamal/opensky/releases">Releases · saadkamal/opensky · GitHub</a></li>
<li><a href="https://gitdiscover.org/repositories/saadkamal/opensky">opensky by saadkamal - GitHub Repository Analysis</a></li>
<li><a href="https://openai.com/index/meet-skydive/">2026-12-15 — OpenAI claims Skydive makes ChatGPT macOS computer control 17x faster</a></li>

</ul>
</details>

**Tags**: `#open-source`, `#speech-recognition`, `#local-inference`, `#AI-tools`, `#accessibility`

---

<a id="item-tech-news-15"></a>
### [Redis confirms 8.4 MB backup breach across 26 customer databases](https://redis.io/blog/security-incident-redis-development-systems-122026/) ⭐️ 7.0/10

Redis has confirmed that 8.4 MB of backups from 26 customer databases were taken in a breach of its development systems, establishing a concrete scope for the incident. The disclosure appears in an official Redis blog post, but the supplied material does not identify the customers involved, say whether the backups have been recovered, or describe how the systems were accessed.

hackernews · wondersky · Dec 16, 18:45 · [Discussion](https://news.ycombinator.com/item?id=50923985)

**「What the disclosure covers」** Redis&\#x27;s own write-up frames the event as a December 14 incident affecting its development systems, and sets out what the company says it verified about software releases along with guidance for customers. A third-party summary of the same disclosure reports that attackers used stolen GitHub tokens and that Redis is rotating its APT signing key, which places the exposed material in the repository and release-signing path rather than in customer production deployments.

**「Impact」** Because the intrusion involved stolen GitHub tokens and 8.4 MB of backups from 26 customer databases, affected customers should treat any data and credentials in those backups as exposed, and operators using Redis&\#x27;s APT repository should verify the rotated signing key before their next package update.

**「Community Discussion」** Commenters focused on limiting blast radius, with one proposing data-volume scoping for access tokens so a short-lived token intended for a small read cannot download an entire history. Another praised the clarity of Redis&\#x27;s disclosure and contrasted it with HashiCorp/IBM, while one commenter thought the MB figure was a typo and another asked why users do not simply self-host Redis.

<details><summary>References</summary>
<ul>
<li><a href="https://redis.io/blog/security-incident-redis-development-systems-122026/">Security Incident: Redis development systems | Redis</a></li>
<li><a href="https://vinish.dev/redis-security-incident-github-tokens-26-backups-apt-key">Redis Security Incident: Stolen GitHub Tokens, 26 Exposed ...</a></li>
<li><a href="https://vinish.dev/redis-security-incident-github-tokens-26-backups-apt-key">Redis Security Incident: Stolen GitHub Tokens, 26 Exposed ...</a></li>

</ul>
</details>

**Tags**: `#redis`, `#security-incident`, `#data-breach`, `#cloud-security`, `#open-source`

---

<a id="item-tech-news-16"></a>
### [Cloudflare releases OIDC bindings that keep tokens out of Workers](https://blog.cloudflare.com/oidc-workers-bindings/) ⭐️ 7.0/10

Cloudflare has released two new bindings in open beta for the Workers runtime: \`federated\_credentials\`, which exposes a scoped \`fetch\(\)\` API with built-in support for AWS, Google Cloud, Anthropic, and OpenAI, and \`oidc\_tokens\`, which returns a signed OIDC JWT through \`getToken\(\)\` for custom providers and internal APIs. Cloudflare says the runtime handles the token exchange and request signing, so Worker code never receives either the OIDC token or the short-lived provider credential. For AWS, the federated binding signs requests with SigV4, and the IAM role trust policy is pinned to a Worker ID that stays stable across renames but changes if the Worker is deleted and recreated.

rss · Cloudflare Blog · Dec 16, 14:00

**「Prior context: capability bindings and the egress-proxy workaround」** Cloudflare Workers already used &quot;capability bindings&quot; for its own services: binding a Worker to a KV namespace or D1 database gives the Worker a runtime-mediated object to call, so no API key ever exists in code and therefore none can leak. Per the post, that guarantee stopped at Cloudflare&\#x27;s boundary — teams reaching external clouds or inference providers, including those sandboxing AI agents, instead relied on credential-injecting egress proxies or standard OIDC workload-identity exchanges. Both approaches leave the signed OIDC JWT and the short-lived provider credential in userland memory, which the post says exposes them to accidental logging, SSRF and redirect replay, and supply-chain or prompt-injection exfiltration.

**「Impact」** Developers using \`federated\_credentials\` must configure the external provider&\#x27;s OIDC trust before calls succeed; for AWS, that means registering Cloudflare&\#x27;s \`/federated\` issuer as an IAM OIDC identity provider and pinning the role to the Worker&\#x27;s subject. Once configured, the Worker can call supported services through the binding without storing long-lived provider API keys as secrets.

**Tags**: `#Cloudflare Workers`, `#OIDC`, `#security`, `#secrets management`, `#serverless`

---

<a id="item-tech-news-17"></a>
### [Apple and Micron agree $8.5B U.S. LPDDR5X modem memory deal](https://www.macrumors.com/2026/12/16/apple-strikes-us-memory-deal/) ⭐️ 7.0/10

Apple and Micron announced an $8.5 billion agreement for Micron to produce LPDDR5X memory for future Apple 5G modems at its Manassas, Virginia, facility starting in 2028, with production expected to continue into the next decade. The memory will be designed for Apple&\#x27;s in-house cellular modems, and the companies said the plant would be the first U.S. facility to make LPDDR5X using the 1-alpha process. Micron will invest at least $1 billion more to expand the site, bringing total Virginia investment above $3.5 billion, and the project is expected to support more than 3,100 jobs.

telegram · zaihuapd · Dec 16, 15:15

**「Context: Apple&\#x27;s modem silicon and U.S. DRAM」** Apple has been developing its own cellular modem silicon rather than relying entirely on outside suppliers, and the Micron deal ties memory production specifically to those in-house 5G modems. LPDDR5X is the low-power DRAM used in mobile devices; Micron&\#x27;s 1-alpha node is an advanced DRAM process generation, and the Manassas, Virginia site would be the first U.S. facility to produce LPDDR5X on it, with output running from 2028 into the next decade.

**「Impact」** The timeline means the U.S.-made modem memory is not scheduled to enter production until 2028, so any benefit to Apple&\#x27;s modem supply chain is prospective rather than immediate.

**Tags**: `#Apple`, `#Micron`, `#semiconductor manufacturing`, `#LPDDR5X`, `#supply chain`

---

<a id="item-tech-news-18"></a>
### [Four US states sue AI firms, seeking mandatory safety oversight](https://www.cnbc.com/2026/12/16/four-states-sue-anthropic-openai-meta-spacex-over-safety-concerns.html) ⭐️ 7.0/10

Attorneys general from Rhode Island, Kentucky, New Mexico and New Hampshire filed suit Wednesday in Rhode Island federal court against Anthropic, OpenAI, Meta, SpaceX, Alphabet, Alibaba, DeepSeek, Moonshot AI and Zhipu. The complaint asks the court to impose independent safety oversight, hold the companies liable for harms caused by their models, and protect whistleblowers. The states also requested a preliminary injunction barring the US defendants from training or releasing frontier models until they prove their systems are safe enough. No ruling granting that request was reported.

telegram · zaihuapd · Dec 16, 15:33

**「Procedural context」** The four attorneys general filed jointly in Rhode Island District Court, and according to The Guardian they are not seeking monetary damages. Axios reports that the filing draws on allegations from 16 whistleblowers and experts about unreleased models, which helps explain why the states are pursuing prospective court-ordered safety oversight rather than compensation.

**「Impact」** If granted, the requested injunction would pause frontier-model training and releases at the named US companies, including Anthropic, OpenAI, Meta, SpaceX and Alphabet, until they meet a court-ordered safety showing. The complaint itself does not yet impose that requirement.

<details><summary>References</summary>
<ul>
<li><a href="https://www.theguardian.com/us-news/2026/dec/16/states-lawsuit-ai-child-safety">Four states sue US and Chinese AI giants in demand for safety ...</a></li>
<li><a href="https://www.axios.com/2026/12/16/state-lawsuit-openai-anthropic-ai">States sue OpenAI , Anthropic , other top companies to halt frontier AI</a></li>

</ul>
</details>

**Tags**: `#AI 监管`, `#AI 安全`, `#诉讼`, `#AI 政策`, `#前沿模型`

---
{% endraw %}
