---
layout: post
title: "ziancube news daily · 2026-12-23 (EN)"
date: 2026-12-23
lang: en
---

{% raw %}
> From 114 items, 18 important content pieces were selected

---

**Technology News**
1. [SpaceX Starship Flight 16 Appears to Complete Double Recovery](#item-tech-news-1) ⭐️ 8.0/10
2. [Cloudflare details eBPF UDP flood protection for Realtime STUN/TURN](#item-tech-news-2) ⭐️ 8.0/10
3. [Samba patches CVSS 9.8 flaw exposing password hashes](#item-tech-news-3) ⭐️ 8.0/10
4. [OpenWrt 25.12.7 fixes 13-year-old uhttpd pre-auth root command flaw](#item-tech-news-4) ⭐️ 8.0/10
5. [Mistral Announces Discovery Program for Frontier AI in Science](#item-tech-news-5) ⭐️ 7.0/10
6. [Aurora Silicon releases beta Linux for Apple Silicon M1–M6](#item-tech-news-6) ⭐️ 7.0/10
7. [Google admits AI search is reducing website traffic](#item-tech-news-7) ⭐️ 7.0/10
8. [Sean Monstar on the Rising Cost of Securing hyper](#item-tech-news-8) ⭐️ 7.0/10
9. [MiniMax, four Chinese EDA firms partner; M4 runs million-gate flow](#item-tech-news-9) ⭐️ 7.0/10
10. [Kansas Declares Emergency After AI-Related Attack Disables Unemployment Insurance](#item-tech-news-10) ⭐️ 7.0/10
11. [SemiAnalysis Estimates 34GW Inner Mongolia Data Center Pipeline, 4GW Delivered](#item-tech-news-11) ⭐️ 7.0/10
12. [Anthropic&\#x27;s Crypto-Notes Gather Claude-Generated Lower-Bound Claims](#item-tech-news-12) ⭐️ 6.0/10
13. [Blood: an early-stage language with tracked service effects](#item-tech-news-13) ⭐️ 6.0/10
14. [OpenRouter Introduces Verified ZDR Designation for LLM APIs](#item-tech-news-14) ⭐️ 6.0/10
15. [Grammarly parent Superhuman settles AI expert-review lawsuit for up to $3.5M](#item-tech-news-15) ⭐️ 6.0/10
16. [Mathematicians demand OpenAI and Anthropic publish proofs for claimed solutions](#item-tech-news-16) ⭐️ 6.0/10
17. [Gabriel Scherer posts position paper on AI in programming languages theory](#item-tech-news-17) ⭐️ 6.0/10
18. [Spritely Goblins v0.19.0 adds end-to-end encrypted relays](#item-tech-news-18) ⭐️ 6.0/10

---

## Technology News

<a id="item-tech-news-1"></a>
### [SpaceX Starship Flight 16 Appears to Complete Double Recovery](https://www.space.com/news/live/spacex-starship-flight-16-live-updates-december-22-2026-starship-launch-double-landing-attempt) ⭐️ 8.0/10

SpaceX&\#x27;s Starship Flight 16 produced an apparent double-recovery milestone: the live-update coverage referenced a booster landing and Starship recovery, and Hacker News commenters described a complete recovery of an orbital launcher. The supplied item is a fragmented set of live-update links, so the exact catch/landing sequence and vehicle condition are not independently detailed here. If the recovery is confirmed, the relevant change for SpaceX and future Starship payload customers is a fully reusable orbital stack moving from demonstration toward refurbishment and cost-per-kilogram questions.

hackernews · iamronaldo · Dec 22, 19:46 · [Discussion](https://news.ycombinator.com/item?id=51012156)

**「Background」** Starship is SpaceX&\#x27;s two-stage, fully reusable super heavy-lift launch vehicle, and Flight 16 was the 16th test flight of the system. The flight was pushed back a day by a ground-side propellant leak, and its profile called for catching both the Super Heavy booster and the Ship upper stage rather than the booster alone.

**「Impact」** For satellite operators and payload planners, the practical consequence hinges less on the catch itself than on turnaround cost and cadence: one commenter calculated that a full stack burns roughly $1 million of methane and oxygen while delivering about 60,000 kg to low Earth orbit — above the 50,000 kg threshold commonly used to define super-heavy-lift — which works out to about $17/kg on propellant alone. The same commenter noted that ground equipment and refurbishment remain unquantified, so that figure is an estimate rather than a published price, and no confirmed $/kg number exists yet to budget a mission against.

**「Community Discussion」** Commenters framed the flight as a historic reusability milestone, with one comparing it to the Wright brothers and another estimating about $17/kg to low Earth orbit from propellant alone while stressing that ground equipment and refurbishment costs will decide real prices. A separate comment argued that Starship&\#x27;s 33-engine booster was initially controversial because the Soviet N1&\#x27;s 30-engine design suffered repeated failures.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/SpaceX_Starship">SpaceX Starship - Wikipedia</a></li>
<li><a href="https://www.space.com/news/live/spacex-starship-flight-16-live-updates-december-21-2026-starship-launch-double-landing-attempt">SpaceX Starship Flight 16 live updates: Starship Flight 16 ... | Space</a></li>
<li><a href="https://phys.org/news/2026-12-spacex-starship-booster-stage-rocket.html">SpaceX catches Starship booster , setting stage for a rocket milestone</a></li>
<li><a href="https://en.wikipedia.org/wiki/Super_heavy-lift_launch_vehicle">Super heavy-lift launch vehicle - Wikipedia</a></li>

</ul>
</details>

**Tags**: `#SpaceX`, `#Starship`, `#reusable launch`, `#aerospace engineering`, `#Hacker News`

---

<a id="item-tech-news-2"></a>
### [Cloudflare details eBPF UDP flood protection for Realtime STUN/TURN](https://blog.cloudflare.com/dos-protection-stun-turn/) ⭐️ 8.0/10

Cloudflare says it built a Linux eBPF-based network filter that drops traffic from very high-rate sources attacking its Realtime STUN and TURN services without adding latency for other users. The filter protects stun.cloudflare.com, an unauthenticated public STUN service, and turn.cloudflare.com, an authenticated TURN relay that uses anycast across more than 335 cities and reached general availability in 2024. The post frames the work around a 2025 UDP flood burst that throttled TURN video traffic, but the available excerpt stops before giving the filter&\#x27;s matching rules, deployment status, or measured results.

rss · Cloudflare Blog · Dec 22, 18:28

**「Why real-time UDP relays need different protection」** STUN and TURN are the WebRTC protocols that let a peer learn the public IP address and port it appears from, and — when a direct peer-to-peer path fails behind NAT or a firewall — relay media through a publicly reachable server that forwards packets to the other peer. Unlike HTTP, these services handle high-throughput UDP and are judged on latency, so a protection scheme that adds delay to legitimate traffic is itself a defect. According to the post, Cloudflare&\#x27;s TURN service reached general availability in 2024 and suffered a UDP flood burst in 2025 in which a shared rate limit caused video communication over TURN to be throttled, dropping packets for users — the precedent behind the new filter that drops only traffic from very high-rate sources.

**「Impact」** For developers using Cloudflare Realtime, the protection is intended to keep STUN and TURN reachable during high-rate UDP floods without adding latency to legitimate real-time traffic. The available excerpt does not specify rate thresholds, false-positive handling, or any customer-side configuration change.

**Tags**: `#networking`, `#DDoS mitigation`, `#STUN/TURN`, `#WebRTC`, `#Cloudflare`

---

<a id="item-tech-news-3"></a>
### [Samba patches CVSS 9.8 flaw exposing password hashes](https://www.samba.org/samba/security/CVE-2026-125632.html) ⭐️ 8.0/10

Samba released versions 4.25.4, 4.24.11 and 4.23.15 to fix CVE-2026-125632, a CVSS 9.8 unauthenticated memory-disclosure vulnerability affecting all versions since 3.4.0. Without authenticating, an attacker can read up to 8 KiB of server memory per request, potentially stealing password hashes and compromising a domain controller. The updates are the shipped fix; administrators should treat exposed credentials as compromised because already-leaked passwords remain valid after patching.

telegram · zaihuapd · Dec 22, 06:31

**「Background」** Samba implements SMB file sharing and can act as an Active Directory domain controller, so its authentication paths process credential material that is valuable to attackers. Because the flaw affects every version since 3.4.0, remediation requires identifying which Samba release branch an installation uses and moving to the corresponding fixed version.

**「Impact」** Administrators running affected Samba versions should upgrade to 4.25.4, 4.24.11 or 4.23.15; setting “restrict anonymous = 2” only blocks anonymous attacks, according to the advisory. Because stolen password hashes remain usable after the update, environments suspected of exploitation should rotate the relevant passwords rather than relying on patching alone.

**Tags**: `#Samba`, `#security vulnerability`, `#CVE-2026-125632`, `#unauthenticated memory disclosure`, `#password hash theft`

---

<a id="item-tech-news-4"></a>
### [OpenWrt 25.12.7 fixes 13-year-old uhttpd pre-auth root command flaw](https://thehackernews.com/2026/12/openwrt-patches-13-year-old-router-web.html) ⭐️ 8.0/10

OpenWrt released 25.12.7 this week, patching a CVSS 9.8 vulnerability in uhttpd that lets anyone able to reach a router&\#x27;s web interface execute commands as root without logging in. The project says the affected code dates back to 2013 and that every version shipping uhttpd-mod-ubus is affected. Exploitation requires network access to the web interface, which the default firewall blocks from the internet, and root execution has so far been demonstrated on only one build. OpenWrt 24.10 is no longer supported and has no dedicated fix for the flaw.

telegram · zaihuapd · Dec 22, 11:40

**「Background」** uhttpd is the lightweight web server used for OpenWrt&\#x27;s router administration interface, and uhttpd-mod-ubus is the package implicated in this flaw. The project&\#x27;s scope statement makes the issue package-dependent: every release that includes uhttpd-mod-ubus is affected.

**「Exposure and upgrade action」** Routers running any release with uhttpd-mod-ubus remain exposed to pre-authentication root command execution by anyone who can reach the LuCI web interface until they are upgraded to 25.12.7. The default firewall keeps the web server off the public internet, so practical exposure is limited to the local network or other networks permitted to reach the interface. Because 24.10 is no longer supported and has no dedicated fix, users still on it need to move to a supported release rather than wait for a 24.10 backport.

<details><summary>References</summary>
<ul>
<li><a href="https://thehackernews.com/2026/12/openwrt-patches-13-year-old-router-web.html">OpenWrt Patches 13-Year-Old Router Web Interface Flaw That ...</a></li>
<li><a href="https://securityonline.info/openwrt-uhttpd-vulnerability-25-12-7/">OpenWrt uhttpd Unauthenticated RCE Fixed in 25.12.7</a></li>

</ul>
</details>

**Tags**: `#OpenWrt`, `#uhttpd`, `#路由器安全`, `#远程代码执行`, `#开源固件`

---

<a id="item-tech-news-5"></a>
### [Mistral Announces Discovery Program for Frontier AI in Science](https://mistral.ai/news/mistral-discovery/) ⭐️ 7.0/10

Mistral announced Discovery, an initiative intended to put frontier AI in the hands of scientists through research and industry partnerships. The supplied announcement does not include model versions, benchmarks, availability terms, or independent validation, so it describes an announced plan rather than a demonstrated capability. It also does not specify which researchers or projects will receive access.

hackernews · notfried · Dec 22, 15:58 · [Discussion](https://news.ycombinator.com/item?id=51008586)

**「Prior context」** Mistral&\#x27;s science push follows its own recent model releases: Horizon&\#x27;s December 18 digest covered Mistral 5 Nano and Flash, the small and fast generation that commenters are now testing alongside the Discovery announcement. It also extends an earlier institutional tie-up — CERN and Mistral signed a statement of intent on October 15, 2026 to build foundation models for scientific discovery — into a wider partnership set that now includes CNRS, INRIA, ASML and Samsung.

**「Partner-gated access」** Researchers outside the named partners—CNRS, INRIA, universities, CERN, ASML and Samsung—have no announced route to use Discovery, so teams planning scientific work should treat access as partnership-gated rather than a general release. OpenAI’s Voyager program follows a similar selective, vetted-partner model, making eligibility and collaboration terms the practical detail to confirm before committing a project to it.

**「Community Discussion」** Commenters focused on Mistral&\#x27;s small &quot;nano&quot; model, with one saying it is being tested as an alternative to Qwen 3.8 Flash Next and another calling its capability for its size impressive; these are user impressions, not benchmark results. Another commenter said the Discovery program looks similar to OpenAI&\#x27;s Voyager program, with the main difference being public perception and trust.

<details><summary>References</summary>
<ul>
<li><a href="https://home.cern/cern-and-mistral-join-forces-to-accelerate-ai-for-science/">CERN and Mistral join forces to accelerate AI for science</a></li>
<li><a href="https://mistral.ai/news/mistral-5/">2026-12-18 — Mistral releases Mistral 5 Nano and Flash models</a></li>
<li><a href="https://bige.si/en/news/openai-voyager/">OpenAI launches Voyager , giving select enterprises and researchers ...</a></li>

</ul>
</details>

**Tags**: `#Mistral AI`, `#AI for science`, `#frontier models`, `#research partnerships`, `#Hacker News discussion`

---

<a id="item-tech-news-6"></a>
### [Aurora Silicon releases beta Linux for Apple Silicon M1–M6](https://aurorasilicon.org/) ⭐️ 7.0/10

Aurora Silicon has released a beta of its Linux distribution for Apple Silicon Macs spanning M1 through M6, according to the project&\#x27;s announcement. The beta is intended for users who want to run Linux natively on Apple&\#x27;s ARM-based hardware rather than macOS. It remains beta software, and the supplied material does not specify a final release date or a complete list of supported configurations.

hackernews · jgoyvaerts · Dec 22, 13:38 · [Discussion](https://news.ycombinator.com/item?id=51006486)

**「Prior work behind the beta」** Aurora Silicon builds on the Asahi Linux project, which did the earlier reverse-engineering work needed to run Linux natively on Apple Silicon rather than in a virtual machine. Aurora packages installers for several distributions and adapts the kernel and drivers so the Mac&\#x27;s display, speakers, and Wi-Fi function under Linux, and it installs alongside macOS as a dual-boot setup. Its new beta extends that base to most Macs using M1 through M6 chips.

**「Impact」** For users, the beta creates a native-Linux option on Apple Silicon, but it also means checking chip-specific support: early reports single out M3 gaming as weaker and describe display and GPU fixes still arriving on M6 hardware.

**「Community Discussion」** Early users praised the beta as daily-drivable on several M1, M4, M5, and M6 machines and said the project&\#x27;s Discord was welcoming. Commenters also debated the reported Omarchy base, with one saying they would wait for other forks, and one argued that Asahi Linux&\#x27;s policy against LLM-generated code has left it falling behind.

<details><summary>References</summary>
<ul>
<li><a href="https://aurorasilicon.org/">Aurora Silicon | Linux and Windows on Apple Silicon</a></li>
<li><a href="https://www.macrumors.com/2026/12/22/linux-beta-supports-macbook-neo-and-m6/">New Linux Beta Supports MacBook Neo and M 6 Macs - MacRumors</a></li>

</ul>
</details>

**Tags**: `#Linux`, `#Apple Silicon`, `#Aurora Silicon`, `#hardware support`, `#ARM`

---

<a id="item-tech-news-7"></a>
### [Google admits AI search is reducing website traffic](https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites) ⭐️ 7.0/10

Google has acknowledged that its AI search answer features are sending “far fewer people” to the websites they cite, in a Google Cloud blog post published December 15 and later deleted, according to The Verge. The post, attributed to Google representatives Vinod Muralidhar and Mike Hansen and spotted by Search Engine Roundtable, said most websites were never built to handle that scenario. The available excerpt does not quantify the decline, and the original post is no longer available for verification.

rss · The Verge · Dec 22, 13:27

**「The arrangement that AI answers disrupt」** The model now under pressure is the long-standing search arrangement in which a crawler indexes a site&\#x27;s HTML, ranks it against competitors, and hands a person a page of links to click through. AI answer engines work differently: they ingest page content directly, summarize it, and return a single answer instead of a list of destinations, a shift Google Cloud CDN staff described in the same post as breaking that contract.

**「Impact」** For publishers and site operators, the report makes citation in an AI answer an unreliable proxy for referral traffic: Google’s own representatives said far fewer users click through, while the available account offers no measurement of the drop or any stated remedy.

<details><summary>References</summary>
<ul>
<li><a href="https://www.seroundtable.com/google-far-fewer-people-click-through-to-see-the-source-42804.html">Google Writes: Far Fewer People Click Through To See The Source</a></li>
<li><a href="https://cloud.google.com/blog/products/networking/make-your-website-ai-crawler-ready-with-cloud-cdn">Make your website AI -crawler ready with Cloud ... | Google Cloud Blog</a></li>

</ul>
</details>

**Tags**: `#AI search`, `#Google`, `#web traffic`, `#publishing`, `#search`

---

<a id="item-tech-news-8"></a>
### [Sean Monstar on the Rising Cost of Securing hyper](https://seanmonstar.com/blog/rising-cost-of-hyper-security/) ⭐️ 7.0/10

Sean Monstar, a hyper maintainer, published a post examining the growing burden and cost of securing hyper, a widely used Rust HTTP library. The supplied item provides only the post title and a comments link, not the specific cost figures, incidents, versions, or remediation measures discussed. It therefore does not establish a shipped security change, release, or funding commitment.

rss · Lobsters · Dec 22, 18:05

**「Background」** hyper is a Rust HTTP library, and the post is written by its maintainer, Sean Monstar. The baseline the post sets for comparison is that hyper historically received fewer than 10 security reports spread across an entire year, which is the reference point against which it measures the increased and more regular flow of reports seen during 2026.

<details><summary>References</summary>
<ul>
<li><a href="https://seanmonstar.com/blog/rising-cost-of-hyper-security/">The Rising Cost of Securing hyper - seanmonstar</a></li>

</ul>
</details>

**Tags**: `#hyper`, `#Rust`, `#open source security`, `#maintenance burden`, `#HTTP libraries`

---

<a id="item-tech-news-9"></a>
### [MiniMax, four Chinese EDA firms partner; M4 runs million-gate flow](https://mp.weixin.qq.com/s/L3OVsCe4ocYAH7yqVM5isg) ⭐️ 7.0/10

MiniMax announced strategic partnerships with four Chinese EDA companies: Empyrean \(华大九天\) for a chip-design agent, Primarius \(概伦电子\) and Hongxin Weina \(鸿芯微纳\) for analog and digital chip design respectively, and Xpeedic \(芯和半导体\) for packaging. The company said its M4 model invoked seven domestic EDA tools to complete a million-gate accelerator design from RTL to a 55 nm layout and pass FPGA validation. The design has not been taped out or signed off, so the result is a company claim of a partial flow rather than a verified production chip.

telegram · zaihuapd · Dec 22, 10:15

**「Background」** EDA is the software tool chain that turns RTL into a physical chip layout, typically spanning synthesis, place-and-route, verification, and signoff. A layout that has passed FPGA validation is not yet a manufacturable design: tapeout submits it to a foundry, and signoff checks must clear before that. Chinese coverage also lists the National EDA Innovation Center as a partner in the MiniMax collaboration, alongside the four EDA companies.

**「Integration, not benchmarks, is the test」** For chip-design teams and the four EDA partners, the practical effect is that MiniMax&\#x27;s agent is being trained against real tool logs, simulation results, and verification reports, with MiniMax saying more than 10 domestic EDA tools have been connected with Huada Jiutian&\#x27;s support. That makes workflow integration—not just model benchmark scores—the thing to evaluate; because the announced million-gate flow has only passed FPGA validation and has not been taped out or signed off, design teams should still require conventional EDA signoff before treating agent output as production-ready.

<details><summary>References</summary>
<ul>
<li><a href="https://www.chinanews.com.cn/cj/2026/12-22/10752919.shtml">MiniMax 与四家国产 EDA 企业达成战略合作，加速推进芯片设计智能化</a></li>
<li><a href="https://www.ithome.com/1/045/673.htm">MiniMax 与四家 国 产 EDA ...</a></li>

</ul>
</details>

**Tags**: `#AI for EDA`, `#chip design`, `#MiniMax`, `#domestic EDA`, `#LLM agents`

---

<a id="item-tech-news-10"></a>
### [Kansas Declares Emergency After AI-Related Attack Disables Unemployment Insurance](https://content.govdelivery.com/attachments/KSOG/2026/12/21/file_attachments/3905562/EO%2026-08%20KDOL%20Cyberattack%20Response%20Executed.pdf) ⭐️ 7.0/10

Kansas Governor Laura Kelly declared a state of emergency on Dec. 21 and signed an executive order temporarily relaxing the deadline for late unemployment claims after an AI-related cyberattack took the state&\#x27;s unemployment insurance system offline. The Kansas Department of Labor said Social Security numbers, bank account information, and other data for people who filed claims between July 1, 2018, and Dec. 9, 2026, may have been exposed. The attack has been contained, but the state has not set a full restoration date, and the executive order says unemployment systems in more than 30 states were affected by this type of attack. The source provides no technical details about the attack vector or the specific role AI played.

telegram · zaihuapd · Dec 22, 12:01

**「Earlier shutdown」** Before the Dec. 21 emergency declaration, the Kansas Department of Labor had taken its unemployment insurance benefits website offline while investigating “suspicious activity” linked to a cyberattack affecting government agencies in multiple states, News From The States reported. The available accounts describe the incident as a suspected AI-enabled cyberattack but do not specify the attack vector or exactly how AI was used.

**「Impact」** Kansas claimants who filed during the covered period face potential exposure of their Social Security numbers and bank account details, so they should watch for identity and financial fraud while the system remains offline and restoration timing is unknown.

<details><summary>References</summary>
<ul>
<li><a href="https://www.newsfromthestates.com/article/kansas-department-labor-grapples-suspected-ai-enabled-cyberattack">Kansas Department of Labor grapples with... | News From The States</a></li>

</ul>
</details>

**Tags**: `#cybersecurity`, `#AI-enabled attacks`, `#government systems`, `#data breach`, `#critical infrastructure`

---

<a id="item-tech-news-11"></a>
### [SemiAnalysis Estimates 34GW Inner Mongolia Data Center Pipeline, 4GW Delivered](https://newsletter.semianalysis.com/p/chinas-west-texas-inside-inner-mongolias) ⭐️ 7.0/10

SemiAnalysis estimates that Inner Mongolia had about 34 GW of committed data-center capacity as of November, including roughly 25 GW in Ulanqab. About 4 GW has been delivered and another 4 GW is under construction, with operating capacity projected to triple between 2026 and 2028, according to the report. The firm identifies power delivery, not generation, as the main constraint: local electricity supply is ample but difficult to route to campuses, and dedicated power infrastructure under construction is planned for 7.6 GW of load—well short of total commitments—with supply expected to be tight in 2027.

telegram · zaihuapd · Dec 22, 13:43

**「Background」** In hyperscale data center clusters, capacity is usually counted at the stage of contracted power quotas, and getting from a contract to racks that are actually energized still requires transmission lines, substations, and other interconnection work, which often takes longer than building the halls themselves. SemiAnalysis&\#x27;s report presents its figures in layers: committed, under construction, and delivered. It points out that local generation capacity is not the binding constraint; connecting the parks to the grid is.

**「Impact」** For data-center developers and AI infrastructure planners, the 34 GW figure represents a committed pipeline rather than available capacity: only about 4 GW has been delivered, and the planned 7.6 GW of dedicated power infrastructure would not cover all commitments. Projects may therefore depend on additional transmission and substation capacity, and the report&\#x27;s expected 2027 supply tightness could delay deployments even where data-center construction is complete.

**Tags**: `#数据中心`, `#AI基础设施`, `#电力瓶颈`, `#内蒙古`, `#SemiAnalysis`

---

<a id="item-tech-news-12"></a>
### [Anthropic&\#x27;s Crypto-Notes Gather Claude-Generated Lower-Bound Claims](https://github.com/anthropics/crypto-notes) ⭐️ 6.0/10

Anthropic&\#x27;s public crypto-notes GitHub repository collects cryptography notes generated by Claude, including claimed asymptotic lower-bound proofs, and the project drew Hacker News discussion. One quoted theorem claims a public-key encryption scheme that takes n gates to use and more than n\(log n\)^c gates to break, but commenters say the log\(n\)^c gap is too weak for practical cryptography. The notes have no independent validation, and one commenter described the repository&\#x27;s index as bare and built a searchable full-text version.

hackernews · madars · Dec 22, 19:56 · [Discussion](https://news.ycombinator.com/item?id=51012335)

**「Background」** A cryptographic lower bound is a proof that breaking a scheme must cost at least a stated amount of computation; deployed public-key encryption and signatures instead rest on problems that are merely believed to be hard, since no such verified bounds exist for them. The repository itself was published as a single commit titled &quot;Initial release&quot; attributed to Claude, containing 222 numbered notes and roughly 193,000 files, according to accounts of the repo from OfficeChai and AI Weekly.

**「Practical takeaway」** For cryptographers and developers, the notes are best read as candidate proof sketches to be independently formalized and checked, not as evidence that any listed construction is secure. The concrete example commenters singled out only separates encrypting from breaking by a polylogarithmic factor, log\(n\)^c, which is far weaker than the exponential hardness practical schemes assume. Packaging also lags the content: commenters noted the bundled index is bare, with one reader building an external searchable index from the full text.

**「Discussion」** Commenters treated the notes as interesting AI-assisted research but not a practical cryptographic advance: samuelknight said the quoted public-key example&\#x27;s log\(n\)^c gap is too weak for cryptography. madars reported building a searchable full-text index because the included index was bare, and alexcarterhq asked which ablated model would best review 187 of the 221 notes.

<details><summary>References</summary>
<ul>
<li><a href="https://github.com/anthropics/crypto-notes">GitHub - anthropics/crypto-notes</a></li>
<li><a href="https://aiweekly.co/alerts/anthropic-posts-222-claude-authored-crypto-notes-to-github">Anthropic Posts 222 Claude-Authored Crypto Notes to GitHub</a></li>
<li><a href="https://officechai.com/ai/anthropic-quietly-dumps-222-cryptography-research-notes-on-github-including-claimed-proofs-of-decades-old-open-problems/">Anthropic Quietly Dumps 222 Cryptography Research Notes On ...</a></li>

</ul>
</details>

**Tags**: `#cryptography`, `#AI-assisted research`, `#formal proofs`, `#LLM`, `#Anthropic`

---

<a id="item-tech-news-13"></a>
### [Blood: an early-stage language with tracked service effects](https://github.com/anomalyco/blood) ⭐️ 6.0/10

Blood is an early-stage open-source programming language that drew Hacker News discussion for language-design choices including functions that declare the services they use, such as the file system or clock. The project is presented as experimental, with no supplied evidence of a stable release, adoption, or independently measured results. Commenters who examined the docs and repository were cautiously positive, while one raised concerns about how the service-effect rules interact with callbacks and interface implementations.

hackernews · closetheloopdev · Dec 22, 20:37 · [Discussion](https://news.ycombinator.com/item?id=51013015)

**「Typed effects and project status」** Blood&\#x27;s organizing idea is a typed effect system: a function&\#x27;s signature records the services it uses, such as the file system or the clock, and a function may only call code requiring a subset of the services it already declares. The project describes itself as a safe systems language with zero unsafe, ownership and value semantics, memory safety without a garbage collector, built-in verification, and a native UI library. Its repository presents the full compiler and standard library source as still to come, so what circulated here is a design and documentation release rather than a toolchain developers can build on yet.

**「Impact」** For developers evaluating Blood, the reported service-effect rule is a compatibility constraint: a function can call only functions that use a subset of its declared services, so user-provided callbacks, hooks, or interface implementations that could use arbitrary services may be difficult to compose. A commenter compared this to the colored-functions problem.

**「Community discussion」** Commenters were split between cautious enthusiasm and concern: one said they were fatigued by &quot;vibecoded languages&quot; but positive on Blood&\#x27;s feature set and might try it, and another asked how human developers fit into a loop where language semantics are optimized for AI and formal bytecode verification. A separate thread focused on the practical limits of service-effect tracking, particularly callbacks and colored-function-style restrictions.

<details><summary>References</summary>
<ul>
<li><a href="https://github.com/anomalyco/blood">GitHub - anomalyco/blood: A safe systems programming language ...</a></li>
<li><a href="https://blood-lang.org/">Blood: a stupidly fast language for building anything</a></li>

</ul>
</details>

**Tags**: `#programming languages`, `#language design`, `#effect systems`, `#AI-assisted programming`, `#open source`

---

<a id="item-tech-news-14"></a>
### [OpenRouter Introduces Verified ZDR Designation for LLM APIs](https://openrouter.ai/blog/announcements/verified-zdr/) ⭐️ 6.0/10

OpenRouter introduced a “Verified ZDR” designation for zero data retention on its LLM API platform. The supplied material does not detail the verification criteria, eligibility rules, which inference providers qualify, or how the designation is enforced, so its practical scope cannot be confirmed from the source. It is a vendor designation rather than an independently measured retention result, leaving customers to determine whether it covers the logging, screening, and routing practices that affect their data.

hackernews · Seattle3503 · Dec 22, 20:33 · [Discussion](https://news.ycombinator.com/item?id=51012951)

**「Background」** Zero data retention \(ZDR\) generally means an API provider does not store the prompts and completions it processes; because OpenRouter routes a single request across many upstream inference providers, a retention guarantee depends on every provider in that path rather than on the router alone. Commenters point to a separate OpenRouter announcement on CSAM screening as an example of automated detection that can require inspecting, and potentially retaining, request content, which they argue complicates a strict ZDR claim. The announcement page itself was not available in the supplied material, so the specific audit, review, or contractual terms behind the &quot;Verified&quot; label are not established here.

**「What the designation does not cover」** Teams citing Verified ZDR in a security or compliance review still need to carve out screening-related retention: OpenRouter&\#x27;s ZDR documentation says prompts and responses are not kept after processing &quot;except when you explicitly choose to have us store them or when retention is needed for CSAM review, reporting, and related legal preservation.&quot; OpenRouter also screens inference requests in flight, including ZDR traffic, so the designation should be read as a statement about provider-side retention rather than a guarantee that no request content is ever inspected or preserved. Buyers should confirm that reach against their own data-processing terms before treating the label as equivalent to plain zero retention.

**「Community discussion」** Commenters welcomed a clearer zero-retention signal but disputed its limits: one argued that automated CSAM screening means the service is not truly ZDR, while another said the designation replaces a personal trust list and suggested “Verified Quants” as a next step. Others pointed to audit and transparency gaps, including reliance on third-party services and configuration exports, and the difficulty of determining where requests are geographically routed.

<details><summary>References</summary>
<ul>
<li><a href="https://openrouter.ai/docs/guides/features/zdr">Zero Data Retention - How OpenRouter gives you control over ...</a></li>
<li><a href="https://openrouter.ai/blog/announcements/csam-screening/">CSAM Screening Across OpenRouter</a></li>
<li><a href="https://infro.io/blog/openrouter-screens-every-request-what-to-tell-your-security-reviewer">OpenRouter screens every request: what to tell your security ...</a></li>

</ul>
</details>

**Tags**: `#AI infrastructure`, `#LLM APIs`, `#data privacy`, `#zero data retention`, `#OpenRouter`

---

<a id="item-tech-news-15"></a>
### [Grammarly parent Superhuman settles AI expert-review lawsuit for up to $3.5M](https://www.theverge.com/ai-artificial-intelligence/1061790/grammarly-expert-review-ai-lawsuit-settlement) ⭐️ 6.0/10

Grammarly parent company Superhuman agreed to pay $3 million to $3.5 million to settle a class-action lawsuit over its AI “Expert Review” feature, which used the names of Verge staff members and other experts without permission. Journalist Julia Angwin filed the suit earlier this year, alleging that Superhuman violated the experts’ privacy and publicity rights and broke New York and California likeness-protection laws. Grammarly disabled Expert Review in March after The Verge’s reporting, and Superhuman CEO Shishir Mehrotra acknowledged the settlement in a statement to The Verge.

rss · The Verge · Dec 22, 22:54

**「How the dispute began」** Grammarly&\#x27;s Expert Review feature used a large language model to produce editing suggestions presented under the names of journalists, authors, and academics without their consent, according to incident documentation from MIT&\#x27;s AI risk repository. The feature was taken offline by Superhuman in March 2026 after reporting on it, and investigative journalist Julia Angwin became the lead plaintiff in a class-action suit filed against Superhuman and Grammarly in the Southern District of New York.

**「Product risk」** For AI product teams, the case is a concrete liability benchmark: withdrawing an unauthorized expert-persona feature did not eliminate settlement exposure, which reached $3.5 million.

<details><summary>References</summary>
<ul>
<li><a href="https://www.bbc.co.uk/news/articles/cx28v08jpe7o">Grammarly pulls AI tool mimicking Stephen King and other writers</a></li>
<li><a href="https://airisk.mit.edu/ai-incidents/1407-grammarly-s-ai-expert-review-allegedly-used-journalists">Grammarly &#x27;s AI Expert Review Allegedly Used Journalists&#x27; and...</a></li>
<li><a href="https://www.bbc.com/news/articles/cx28v08jpe7o">Grammarly pulls AI tool mimicking Stephen King and other writers</a></li>

</ul>
</details>

**Tags**: `#AI ethics`, `#privacy`, `#legal settlement`, `#Grammarly`, `#AI impersonation`

---

<a id="item-tech-news-16"></a>
### [Mathematicians demand OpenAI and Anthropic publish proofs for claimed solutions](https://www.theverge.com/ai-artificial-intelligence/1061344/mathematicians-challenge-openai-to-show-receipts-millennium-prize) ⭐️ 6.0/10

Mathematicians are pressing OpenAI and Anthropic to publish verifiable proofs behind their claimed solutions to major mathematics problems, according to The Verge. The report says both companies have announced results without following the field&\#x27;s basic &quot;show your work&quot; norm, including a recent announcement that arrived only as a quiet Saturday-evening update to a website. Researchers are described as exasperated at having to work out for themselves what the claimed results mean. The supplied excerpt is truncated and does not name the specific problems, the mathematicians involved, or any formal rebuttals, so the substance of the claims remains unverified here.

rss · The Verge · Dec 22, 19:43

**「Why proofs matter here」** The Millennium Prize problems are a short list of famously unsolved mathematical questions, each carrying a $1 million award, and a claimed solution only counts once the argument survives expert scrutiny. The Verge reports that OpenAI&\#x27;s most recent claim to one of these problems surfaced as a quiet update to a company website on a Saturday evening rather than as an announcement, following an earlier claim that rattled the field. Mathematics has no formal submission channel for such results — publication and peer review are how claims become accepted — which is why the demand for written, checkable proofs is the flashpoint rather than the claims themselves.

**「Verification gap keeps prize claims in limbo」** Because the Clay Mathematics Institute&\#x27;s $1 million Millennium Prize goes to the first proof that passes rigorous review, an announced result that arrives without a published, checkable proof cannot be assessed for the award at all. In the meantime, mathematicians are left to reconstruct and check the claimed results themselves, so the practical burden of verification falls on the researchers the announcements were aimed at.

<details><summary>References</summary>
<ul>
<li><a href="https://www.nytimes.com/2026/09/10/science/tristan-buckmaster-openai-math-navier-stokes.html">The Mathematician Crushed Between OpenAI and Anthropic Over...</a></li>

</ul>
</details>

**Tags**: `#AI research`, `#mathematics`, `#OpenAI`, `#reproducibility`, `#industry news`

---

<a id="item-tech-news-17"></a>
### [Gabriel Scherer posts position paper on AI in programming languages theory](https://www.irif.fr/~scherer/ai/position-paper/ai-position-paper.pdf) ⭐️ 6.0/10

Gabriel Scherer has published a position paper titled &quot;AI in programming languages theory,&quot; hosted as a PDF on the IRIF institutional site. The item as syndicated contains no abstract, argument, or findings — only a link to a Lobsters comment thread — so the paper&\#x27;s specific claims, scope, and recommendations cannot be assessed from the supplied material. The title and venue indicate an academic position piece on how AI relates to programming languages theory rather than a released tool, dataset, or measured result. No community comments were available to indicate how readers received it.

rss · Lobsters · Dec 22, 10:59

**「Context」** The item is a position paper — an argument for a community stance rather than a report of new experimental results — attributed to Gabriel Scherer of INRIA Paris and IRIF, Université Paris Cité. Its stated premise, per the paper&\#x27;s opening, is that generative AI tools are disrupting theoretical research, and it proposes general purposes and principles plus concrete proposals for the academic community, aimed at helping academics make usage choices from a cost/benefit assessment. The item itself supplies no further substantive content beyond a link to a comments thread, so the specific arguments and proposals remain unverified here.

<details><summary>References</summary>
<ul>
<li><a href="https://www.irif.fr/~scherer/ai/position-paper/ai-position-paper.pdf">AI in programming languages theory: a position paper</a></li>

</ul>
</details>

**Tags**: `#AI`, `#programming languages`, `#theory`, `#position paper`

---

<a id="item-tech-news-18"></a>
### [Spritely Goblins v0.19.0 adds end-to-end encrypted relays](https://spritely.institute/news/spritely-goblins-v0-19-0-end-to-end-encrypted-relays.html) ⭐️ 6.0/10

Spritely Goblins v0.19.0 introduces end-to-end encrypted relays for the capability-security-focused distributed programming project. The release remains pre-1.0, so it is an incremental update for developers working with Goblins&\#x27; secure distributed systems model. The supplied announcement contains only the release title and a link, with no details on the encryption protocol, configuration, compatibility, or migration.

rss · Lobsters · Dec 22, 21:30

**「Background」** Spritely Goblins is the Spritely Institute&\#x27;s distributed programming system, designed so programs can perform asynchronous operations against objects that may live anywhere on the network. An archived v0.15.0 announcement said that release brought Goblins to the browser and noted that the relay netlayer intended for Goblins&\#x27; OCapN code should be properly end-to-end encrypted. The v0.19.0 release is titled as adding end-to-end encrypted relays, the relay-layer property that earlier announcement identified as the target.

<details><summary>References</summary>
<ul>
<li><a href="https://spritely.institute/goblins/">Goblins : Distributed Programming — Spritely Institute</a></li>
<li><a href="https://web.archive.org/web/20250124215533/https://spritely.institute/news/spritely-goblins-v0-15-0-goblins-in-the-browser.html">Spritely Goblins v 0 .15.0: Goblins in the browser! — Spritely Institute</a></li>

</ul>
</details>

**Tags**: `#Spritely Goblins`, `#end-to-end encryption`, `#capability security`, `#distributed systems`, `#open source`

---
{% endraw %}
