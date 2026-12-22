---
layout: post
title: "ziancube news daily · 2026-12-22 (EN)"
date: 2026-12-22
lang: en
---

{% raw %}
> From 114 items, 18 important content pieces were selected

---

**Technology News**
1. [JFrog reports 4,000 malicious skills.sh agent skills spreading Windows infostealer](#item-tech-news-1) ⭐️ 8.0/10
2. [Pi Roam: a framework for persistent multi-user apps with AI agents](#item-tech-news-2) ⭐️ 7.0/10
3. [OpenAI Voyager Draws Debate Over Restricted Frontier-Model Access](#item-tech-news-3) ⭐️ 7.0/10
4. [Anthropic releases Claude Opus 5.6 and Sonnet 5.6 under tighter guardrails](#item-tech-news-4) ⭐️ 7.0/10
5. [Portugal’s Caixa Geral de Depósitos goes offline after cyberattack](#item-tech-news-5) ⭐️ 7.0/10
6. [NVIDIA walks through agentic Microduck control in Isaac Sim and Jetson Orin Nano](#item-tech-news-6) ⭐️ 7.0/10
7. [DeepSeek reportedly to charge web and App users by usage, not subscription](#item-tech-news-7) ⭐️ 7.0/10
8. [Lawsuit alleges Meta seeded 82 TiB of pirated books via AWS](#item-tech-news-8) ⭐️ 7.0/10
9. [llama.cpp b13576 extends --kv-offload-dir to sparse attention layers](#item-tech-news-9) ⭐️ 6.0/10
10. [Essay Urges Open-Sourcing LLM Reasoning Traces](#item-tech-news-10) ⭐️ 6.0/10
11. [Crowdsourced agent-log repository seeks traces for open-source LLM research](#item-tech-news-11) ⭐️ 6.0/10
12. [OpenAI claims GPT-Ada aided physics progress, with little detail](#item-tech-news-12) ⭐️ 6.0/10
13. [Datasette-files adds file storage to Datasette](#item-tech-news-13) ⭐️ 6.0/10
14. [Liquid AI claims up to 4.5x faster LFM3 on laptops and phones](#item-tech-news-14) ⭐️ 6.0/10
15. [Linux 7.4 defaults HDMI 2.1 on for some AMD GPUs, adds Snapdragon X2 support](#item-tech-news-15) ⭐️ 6.0/10
16. [Instinct becomes first third-party AI agent with approved Amazon shopping integration](#item-tech-news-16) ⭐️ 6.0/10
17. [Jeff Dean, Andrew Ng and 75 Others Reportedly Oppose Open-Source AI Real-Name Rule](#item-tech-news-17) ⭐️ 6.0/10
18. [Microsoft Cloud Outage Prompts Internal &\#x27;Code Red&\#x27; Over Collaboration](#item-tech-news-18) ⭐️ 6.0/10

---

## Technology News

<a id="item-tech-news-1"></a>
### [JFrog reports 4,000 malicious skills.sh agent skills spreading Windows infostealer](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) ⭐️ 8.0/10

JFrog research reports that about 4,000 malicious agent skills on skills.sh were distributing a Windows infostealer. In the discussion, a Vercel staff member working on skills.sh said surge.sh sources have been removed from leaderboards and search and blocked from re-indexing, GitHub has begun taking down the malicious repositories, and unscanned skill pages now disclose that status. The same staff member cautioned that a passing scan is not a guarantee, and said scanning coverage is being expanded with security partners.

hackernews · acossta · Dec 21, 15:50 · [Discussion](https://news.ycombinator.com/item?id=50992330)

**「What an agent skill is」** Agent skills are Markdown instruction bundles that a coding agent loads and follows at runtime; as JFrog&\#x27;s report puts it, you add one and the agent &quot;reads its Markdown and runs whatever the Markdown says,&quot; which makes the format both easy to install and easy to trust. Directories such as skills.sh collect and rank these skills, so placement in a leaderboard or search listing is how most users — and agents told to go find a skill — encounter them in the first place.

**「Impact」** Anyone who installed a skill from a surge.sh source should stop using it until its provenance is verified, because the campaign delivered a Windows infostealer and the Vercel update does not identify which previously installed skills are clean. Developers should also treat a passing scan as weak assurance rather than proof of safety, the staff member said.

**「Community discussion」** Commenters focused on prevention: damowangcy argued that an AI agent may install a malicious skill from a vague request even when a human would balk, while socalgal2 and radium3d suggested model-level skepticism or an explicit &\#x27;always ask&\#x27; rule before installing third-party skills. cebert said current models are good enough that they use few skills, an anecdotal view rather than evidence of safety.

<details><summary>References</summary>
<ul>
<li><a href="https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/">LeaderboardCoup - Massive skills . sh campaign uses 8,000+...</a></li>

</ul>
</details>

**Tags**: `#AI agent security`, `#supply-chain attacks`, `#malware`, `#skills.sh`, `#Windows infostealer`

---

<a id="item-tech-news-2"></a>
### [Pi Roam: a framework for persistent multi-user apps with AI agents](https://pi.dev/roam) ⭐️ 7.0/10

Pi Roam, a project from the Pi/Earendil ecosystem, is presented as a framework for running and accessing persistent, multi-user applications in which AI agents work alongside human users. Commenters describe it as more than a desktop client for Pi: the default app is a conventional chat-and-code interface, but the underlying primitives are said to be malleable enough to reshape into other kinds of apps. The project drew substantial Hacker News attention \(665 points, 195 comments\), and the most consistent criticism was that its scope is hard to pin down and that it is packaged as a Mac app rather than as reusable APIs.

hackernews · warthog · Dec 21, 17:05 · [Discussion](https://news.ycombinator.com/item?id=50993391)

**「Pi ecosystem context」** Pi Roam comes out of Earendil&\#x27;s existing Pi toolchain, which includes Pi AI \(a low-level TypeScript library for talking to inference providers\), Pi Durable \(a harness-as-library for building agents that survive crashes\), and the Pi CLI terminal coding agent. Earendil describes Roam itself as an experimental agentic operating system and platform built on Durable and Chord, in which each person runs a Pi server on their own machine that people and agents use together from a browser on desktop or phone.

**「Impact」** Developers who have already built their own remote-connection, persistence, and authentication layers cannot reuse them with Roam, because it is shipped as a Mac app tied to a specific implementation rather than as extensible pieces of Pi. Teams running the underlying Pi agent toolkit should also note that it executes with the permissions of the user and process that launched it by default; stronger isolation requires containerizing or sandboxing it, which is an operational step Roam adopters inherit.

**「Community discussion」** Commenters split between interest in the primitives and frustration with how they are exposed: one argued Roam is a framework rather than a desktop client, while another said they had already built their own remote-connection, persistence, and authentication layers and wanted those as extensible pieces in Pi instead of a Mac app tied to a specific implementation. A third commenter predicted the invite-style collaboration capability would be copied quickly by Anthropic or OpenAI, calling it &quot;a feature, not a product.&quot;

<details><summary>References</summary>
<ul>
<li><a href="https://pi.dev/roam">Pi Roam: craft anything, with anyone, anywhere - pi.dev</a></li>
<li><a href="https://docs.earendil.com/pi/latest/roam">Pi Roam · Pi · Earendil Docs</a></li>
<li><a href="https://earendil.com/posts/pi-roam/">Pi Goes Roaming | Earendil</a></li>
<li><a href="https://github.com/earendil-works/pi">GitHub - earendil - works / pi : AI agent toolkit: unified LLM API, agent ...</a></li>

</ul>
</details>

**Tags**: `#AI agents`, `#developer tools`, `#distributed apps`, `#multi-user collaboration`, `#Pi/Earendil`

---

<a id="item-tech-news-3"></a>
### [OpenAI Voyager Draws Debate Over Restricted Frontier-Model Access](https://openai.com/index/voyager/) ⭐️ 7.0/10

Hacker News users discussed an OpenAI item titled “Voyager,” which the submission characterizes as a frontier model with restricted access and apparent electronic-design-automation \(EDA\) capabilities. The item supplied here contains no article text, so the model’s actual capabilities, release status, pricing, and access conditions cannot be confirmed. The discussion centered on whether access is being limited to selected organizations and on what that would mean for EDA work; those points are commenter characterizations, not verified product details.

hackernews · thm · Dec 21, 13:58 · [Discussion](https://news.ycombinator.com/item?id=50990681)

**「Context」** Voyager is an OpenAI access program rather than a standalone model release: OpenAI describes it as bringing companies and research organizations closer to the AI frontier, and a companion video says participants get access to forthcoming AI capabilities \(tool-2-1, tool-2-3\). The supplied material does not provide model specifications, eligibility criteria, pricing, or a public availability date, so the program&\#x27;s technical scope remains unverified.

**「Limited access shapes evaluation」** Because Voyager is limited to a small group of partners and its first model, GPT-Ada, is not generally available, developers and chip designers outside that group cannot independently test the reported chip-design and kernel capabilities; those results remain self-reported rather than externally verified.

**「Community Discussion」** Commenters disagreed over restricted access: one described a two-tier system in which consumer access lags behind selected users, while another argued that cutting-edge technology is routinely limited to organizations that can demonstrate need and pay. A separate thread focused on the model’s apparent EDA ability and the unusually tight secrecy around commercial EDA tools.

<details><summary>References</summary>
<ul>
<li><a href="https://openai.com/index/voyager/">Introducing OpenAI Voyager | OpenAI</a></li>
<li><a href="https://www.youtube.com/watch?v=k6k-l4MAPCg">Introducing OpenAI Voyager - YouTube</a></li>
<li><a href="https://community.openai.com/t/introducing-openai-voyager-and-gpt-ada/1444596">Introducing OpenAI Voyager and GPT-Ada</a></li>
<li><a href="https://explainx.ai/blog/openai-voyager-gpt-ada-early-access-program-chip-design-december-2026">OpenAI Voyager and GPT-Ada: What Partners Get First ...</a></li>

</ul>
</details>

**Tags**: `#OpenAI`, `#frontier models`, `#restricted access`, `#EDA`, `#AI policy`

---

<a id="item-tech-news-4"></a>
### [Anthropic releases Claude Opus 5.6 and Sonnet 5.6 under tighter guardrails](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) ⭐️ 7.0/10

Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6 at the same prices as their predecessors, with subscribers receiving a 2x usage limit and a free reset over the holiday period. Artificial Analysis reported that Opus 5.6 scored 65 on its Intelligence Index, three points above Fable 5.2 and ten above Opus 5.5, while Opus 5.6 at low effort scored 59, above Opus 5.5 at max effort at 55, at less than half Fable 5.2&\#x27;s cost per task. The release was accompanied by Anthropic&\#x27;s announcement that, starting with its next Opus model, it will block research on LLM pretraining; Anthropic frames the restriction as a safeguard against misuse, while the policy drew criticism from outside researchers.

hackernews · \_hmj · Dec 21, 19:36 · [Discussion](https://news.ycombinator.com/item?id=50995718)

**「Background」** Horizon&\#x27;s December 19 digest reported that Anthropic said it would block research into pretraining data, tokenizers, model architecture, optimizers, and scaling starting with its next-generation Opus model, with automatic fallback to earlier models and API opt-in for developers. The Opus 5.6 and Sonnet 5.6 launch follows that announcement and is being discussed alongside user reports that the new guardrails are rejecting research-related queries.

**「Restrictions cut both ways」** Developers and researchers whose work touches LLM pretraining — or topics the classifier reads as adjacent — now face refusals from the new models, with one Hacker News commenter reporting that a busy-beaver halting question and an entropy/Kolmogorov-complexity question were both rejected as \`\[cryptanalysis\]\`. The policy has also produced a licensing countermeasure: The Shop published MITNC-1.0 \(&quot;MIT + NO CLAUDE&quot;\) on December 19, 2026, granting MIT-style permission to everyone except Anthropic and parties acting on its behalf, and Simon Willison&\#x27;s write-up says it has already appeared in 11,000 repositories.

**「Community Discussion」** Commenters reported false positives: one said two math prompts were rejected with a \`\[cryptanalysis\]\` label, and another said biology-related work now hits safeguards that did not block Opus 5.5. One commenter defended Anthropic&\#x27;s stated preference to start strict and narrow safeguards over time, framing the false positives as an intentional tradeoff.

<details><summary>References</summary>
<ul>
<li><a href="https://www.anthropic.com/news/expanding-safeguards-ai-research">2026-12-19 — Anthropic Reportedly to Block Pretraining Research on Next-Gen Claude Opus</a></li>
<li><a href="https://github.com/the-shop/mitnc">GitHub - the-shop/ mitnc : MIT + NO CLAUDE License ...</a></li>
<li><a href="https://www.youtube.com/watch?v=qU5y50BqUlQ">Developers Just Banned Anthropic From Using Their Code | MIT ...</a></li>

</ul>
</details>

**Tags**: `#Anthropic`, `#Claude`, `#LLM releases`, `#AI guardrails`, `#model evaluation`

---

<a id="item-tech-news-5"></a>
### [Portugal’s Caixa Geral de Depósitos goes offline after cyberattack](https://www.cgd.pt/) ⭐️ 7.0/10

Caixa Geral de Depósitos, Portugal’s largest bank, shut its website and mobile app after a cyberattack. The available item gives no details on the attack vector, whether customer data or funds were affected, or when services would return. Commenters citing other coverage said the outage was projected to last four days, while one commenter said the separately run SIBS ATM and payment-terminal network was unaffected.

hackernews · pranshuchittora · Dec 21, 20:57 · [Discussion](https://news.ycombinator.com/item?id=50997270)

**「Background」** Caixa Geral de Depósitos, founded in 1876 and headquartered in Lisbon, is Portugal&\#x27;s largest bank, so a failure of its own digital channels affects a large share of the country&\#x27;s retail customers. Commenters noted that Portugal&\#x27;s ATM network and card-payment terminals are run by a separate company, SIBS, and were reported unaffected, which helps explain how card and cash payments can continue while a single bank&\#x27;s website and app are offline.

**「Customer access」** CGD customers lose online account access through the bank’s website and app during the shutdown, so they may need to rely on cards or cash for payments. Portugal’s Multibanco ATM network is a nationwide system separate from CGD’s online services, and SIBS describes itself as a payments provider serving more than 150 million people across four continents.

**「Community Discussion」** Commenters focused on contingency planning: one cited European Central Bank supervisory-board advice to keep limited physical cash for emergencies, while another stressed that Portugal’s ATM and payment-terminal network is managed by SIBS and was unaffected. A third commenter questioned how a bank with €100 billion in assets could leave its website and app offline for a projected four days.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Caixa_Geral_de_Dep%C3%B3sitos">Caixa Geral de Depósitos - Wikipedia</a></li>
<li><a href="https://www.sibs.com/">SIBS - Partner in Payments</a></li>
<li><a href="https://wise.com/gb/blog/atms-in-portugal">ATMs In Portugal : locations, fees, and tips - Wise</a></li>

</ul>
</details>

**Tags**: `#cybersecurity`, `#banking infrastructure`, `#service outage`, `#operational resilience`, `#cyberattack`

---

<a id="item-tech-news-6"></a>
### [NVIDIA walks through agentic Microduck control in Isaac Sim and Jetson Orin Nano](https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck) ⭐️ 7.0/10

A Hugging Face blog post under NVIDIA&\#x27;s account, titled &quot;From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano,&quot; describes an approach for controlling a Microduck robot through agentic AI. The post combines Isaac Sim, NVIDIA&\#x27;s robotics simulation environment, with the Jetson Orin Nano edge computing module. No source text was available, so the specific models, software versions, and measured results presented in the walkthrough could not be verified.

rss · Hugging Face Blog · Dec 21, 17:08

**「Background」** Microduck already has a documented simulation-to-reality workflow: NVIDIA&\#x27;s Hugging Face organization page lists an earlier article, &quot;Train in Simulation, Deploy on a Real Robot: Microduck with Isaac Lab 3.0,&quot; while Seeed Studio&\#x27;s wiki documents a Microduck reinforcement-learning path on Jetson covering environment deployment, policy inference, and custom motion training. Those earlier materials establish the prerequisite pieces the new post combines: robot skills developed in simulation and then run on Jetson edge hardware.

<details><summary>References</summary>
<ul>
<li><a href="https://huggingface.co/nvidia">Org profile for NVIDIA on Hugging Face, the AI community building the...</a></li>
<li><a href="https://wiki.seeedstudio.com/ai_robotics_microduck_rl_on_jetson/">Microduck RL on Jetson | Seeed Studio Wiki</a></li>

</ul>
</details>

**Tags**: `#robotics`, `#AI agents`, `#simulation`, `#edge AI`, `#NVIDIA`

---

<a id="item-tech-news-7"></a>
### [DeepSeek reportedly to charge web and App users by usage, not subscription](https://mp.weixin.qq.com/s/NGSsqwZoQQSNb6f21ZVYuQ) ⭐️ 7.0/10

DeepSeek reportedly plans to introduce paid usage on its web and App products for the first time, billed by consumption rather than a monthly subscription, according to an exclusive report from LatePost. The service would remain free by default; after a user exhausts the free quota, they could choose to enable paid usage themselves. Rates are said to reference DeepSeek&\#x27;s existing API pricing, and paying users may later receive additional benefits. The report has not been independently confirmed, and DeepSeek has not announced a launch date or the size of the free quota.

telegram · zaihuapd · Dec 21, 12:05

**「Why usage-based rather than subscription」** Until now DeepSeek&\#x27;s web and App products have been free to ordinary users, with the company charging developers for API access instead. That API pricing is metered by consumption, and the reported consumer tier is said to reference those API rates, so the paid option extends DeepSeek&\#x27;s existing per-use billing model to end users rather than introducing a new one. Other coverage of the same LatePost report notes that mainstream AI assistants generally sell consumer access through subscriptions, making pay-as-you-go a more restrained commercial choice in which users weigh each use against its cost.

**「What it means」** If the reported plan takes effect as described, heavy web and App users would move from unlimited free access to per-use charges tied to API rates, so their cost would scale with usage rather than a fixed monthly fee. Because payment is opt-in after the free quota runs out, users would need to decide whether to enable billing rather than being converted automatically.

<details><summary>References</summary>
<ul>
<li><a href="https://finance.eastmoney.com/a/202612213960399310.html">DeepSeek 将首次向普通用户收 费 但不是包月 _ 东方财富 网</a></li>
<li><a href="https://tech.ifeng.com/c/8z2gcYnZ23q">DeepSeek 将首次向普通用户收 费 ： 网 页 和 App 端 按 量 计 费 ，非包月</a></li>

</ul>
</details>

**Tags**: `#DeepSeek`, `#AI pricing`, `#consumer AI`, `#usage-based pricing`, `#AI industry`

---

<a id="item-tech-news-8"></a>
### [Lawsuit alleges Meta seeded 82 TiB of pirated books via AWS](https://www.tomshardware.com/tech-industry/artificial-intelligence/meta-allegedly-seeded-82-tib-of-pirated-books-via-annas-archive-in-largest-known-piracy-operation-lawsuit-claims-2-000-aws-servers-ran-torrents-for-21-months) ⭐️ 7.0/10

A lawsuit by publishers and authors alleges that from October 2022 to June 2024, Meta used about 2,000 AWS servers to seed Anna&\#x27;s Archive over BitTorrent for 21 months; a plaintiff expert estimates the operation downloaded about 333 TiB and uploaded about 82 TiB of pirated books. The complaint says Meta configured its download client to upload simultaneously, whereas OpenAI&\#x27;s downloading did not, and Meta has previously argued that training on pirated material is not illegal when it does not seed. The allegations have not been proven in court and are summarized here from a secondary report.

telegram · zaihuapd · Dec 21, 13:44

**「Background」** BitTorrent moves data in pieces exchanged among peers, so a client that uploads while downloading also distributes the file; that is the distinction behind the complaint&\#x27;s seeding allegation. The claim follows earlier scrutiny of how Meta obtained books for AI training: Horizon&\#x27;s Dec. 15 digest reported newly unsealed documents describing &quot;Project Vellum,&quot; which allegedly sought to buy up to 20 million physical books, scan them, and destroy them for training its Muse Spark model. That earlier report concerned acquisition of physical books, while this suit concerns alleged distribution of a shadow library&\#x27;s torrents.

**「Impact」** AI developers that obtain training data through BitTorrent face a concrete audit point: the complaint&\#x27;s allegation treats Meta&\#x27;s upload/seeding configuration, not only its downloads, as distinct from OpenAI&\#x27;s conduct, so leaving a client&\#x27;s default upload enabled could support a distribution claim in copyright litigation.

<details><summary>References</summary>
<ul>
<li><a href="https://www.politico.com/news/2026/12/14/project-vellum-inside-metas-effort-train-ai-on-millions-of-books-without-paying-the-authors">2026-12-15 — Meta&#x27;s Project Vellum allegedly sought 20 million books for AI training</a></li>

</ul>
</details>

**Tags**: `#AI training data`, `#copyright litigation`, `#Anna&\#x27;s Archive`, `#BitTorrent`, `#Meta`

---

<a id="item-tech-news-9"></a>
### [llama.cpp b13576 extends --kv-offload-dir to sparse attention layers](https://github.com/ggml-org/llama.cpp/releases/tag/b13576) ⭐️ 6.0/10

llama.cpp build b13576 generalizes \`--kv-offload-dir\` so the K/V cache of sparse-attention layers can be kept in a mapped file, replacing the earlier hardcoded qwen4exp path with a layer-filter callback and a shared \`kv\_rows\` gather. The release says this enables deepseek32, glm-dsa, mistral-large4, hy-v4, and dots3note alongside qwen4exp without per-model gather code, while the memory implementation decides which layers use the file and the context rejects the flag if none do. The mapped-file path is guarded for Linux and Apple platforms, leaves \`-nkvo\` K/V alone, and includes fixes for gather ordering and macOS file clearing. No benchmarks or measured memory savings were included.

github · github-actions\[bot\] · Dec 21, 15:47

**「Prior limitation」** llama.cpp&\#x27;s --kv-offload-dir keeps a model&\#x27;s K/V cache in a host-mapped file instead of RAM, which is how long-context inference can fit on memory-limited machines. Before this build, the option was wired into the cache code through a hardcoded check for the qwen4exp architecture, so other models with sparse attention — layers that attend to only a selected subset of token positions — could not use file-backed K/V. This release replaces that per-model check with a general callback filter plus a shared row-gather path, and lets the memory object itself report how many layers it keeps in the file, so the context can reject the flag when no layer qualifies.

**「Impact」** Users running sparse-attention models on Linux or macOS can direct eligible K/V layers to a mapped file with \`--kv-offload-dir\`, but they should confirm that the model reports file-backed layers because llama.cpp now refuses the flag when none are eligible; \`-nkvo\` configurations are unaffected.

**Tags**: `#llama.cpp`, `#KV cache offloading`, `#sparse attention`, `#LLM inference`, `#memory optimization`

---

<a id="item-tech-news-10"></a>
### [Essay Urges Open-Sourcing LLM Reasoning Traces](https://www.jonat.li/writing/share-your-traces) ⭐️ 6.0/10

A blog post argues that developers using proprietary LLMs should publish their reasoning traces instead of canceling subscriptions, framing shared traces as material others could use to bootstrap model reasoning. It is an opinion essay, not a shipped tool or independently measured result, and the supplied item includes only a summary of the post rather than its full text or specific claims. The accompanying Hacker News thread drew 525 points and 126 comments, indicating substantial discussion but not consensus.

hackernews · davidyli · Dec 21, 20:45 · [Discussion](https://news.ycombinator.com/item?id=50997088)

**「Context: traces, distillation, and the data gap」** The essay accompanies commontraces.org, a site the author created for uploading coding-agent traces publicly, and it argues that sharing such traces helps open labs close the data gap with frontier providers. The underlying concept is distillation: a model&\#x27;s intermediate reasoning output can be captured and used to train or guide another model, and research has demonstrated injecting a reasoning trace from a proprietary API into a weaker model from the same provider family.

**「Impact」** For developers considering the advice, the discussion identifies a concrete precondition: review traces for confidential or job-related content before publishing, since commenters said valuable traces are often exactly the ones that cannot be made public.

**「Community Discussion」** Commenters split over trace fidelity: one argued that even reasoning summaries can be post-processed into a corpus that shortcuts a model&\#x27;s reasoning, while another said closed models no longer expose the literal token-level output that makes distillation valuable. A separate objection was that most user data is either too low-value to help training or too sensitive to disclose.

<details><summary>References</summary>
<ul>
<li><a href="https://www.jonat.li/writing/share-your-traces">don&#x27;t cancel your subscriptions, open-source your traces</a></li>
<li><a href="https://x.com/jonat_li">Jonathan Li (@jonat_li) / X</a></li>
<li><a href="https://arxiv.org/pdf/2608.09867">Stealing Reasoning Traces from Proprietary LLM APIs - arXiv.org</a></li>

</ul>
</details>

**Tags**: `#LLM distillation`, `#reasoning traces`, `#open data`, `#inference optimization`, `#AI privacy`

---

<a id="item-tech-news-11"></a>
### [Crowdsourced agent-log repository seeks traces for open-source LLM research](https://commontraces.org/) ⭐️ 6.0/10

A Hacker News post is soliciting agent logs for a crowdsourced repository at commontraces.org intended to support open-source LLM research. The submission provides no project documentation or source content, so the site’s current upload volume, licensing terms, and data-handling practices are not established in the available material. The effort is presented as early-stage and community-driven rather than as a shipped dataset or a verified research result.

hackernews · MonLiH · Dec 21, 19:52 · [Discussion](https://news.ycombinator.com/item?id=50996047)

**「Open trace corpora」** The project describes itself as a crowdsourced collection of real coding-agent traces that contributors upload under CC0, after which anyone can download and use them. It thus follows a broader pattern of openly licensed data repositories for researchers, such as Common Crawl, the nonprofit web-crawl archive founded in 2007 that distributes crawl data without individual licensing deals.

**「Provenance and storage limits」** Anyone training on the repository inherits a verification burden: commenters point out that the site agreement only bans &quot;fake or made-up traces presented as real sessions,&quot; which they consider too ambiguous to stop a lab from contributing misleading data, so downstream users should assume they need their own provenance checks. Storage is the other immediate constraint — one commenter reported 37 traces totaling 109 MB, suggesting that without categorization or distributed hosting the collection becomes unwieldy well before it reaches training-set scale.

**「Community discussion」** Commenters debated whether such traces are worth collecting at all: one argued traces should live with the projects that generated them, while another said closed models no longer expose genuine reasoning traces and that distillation depends on literal token-by-token output. Others focused on provenance and scale, warning that model vendors could poison the dataset and that the user agreement is too ambiguous to stop them; one commenter reported 37 traces totaling 109 MB and questioned how storage would scale.

<details><summary>References</summary>
<ul>
<li><a href="https://commontraces.org/">commontraces : real coding- agent traces in the public domain</a></li>
<li><a href="https://commoncrawl.org/">Common Crawl - Open Repository of Web Crawl Data</a></li>

</ul>
</details>

**Tags**: `#LLM agents`, `#open-source LLM research`, `#training data`, `#data provenance`, `#crowdsourced datasets`

---

<a id="item-tech-news-12"></a>
### [OpenAI claims GPT-Ada aided physics progress, with little detail](https://openai.com/index/gpt-ada-physics/) ⭐️ 6.0/10

OpenAI has announced that GPT-Ada helped physicists make progress on decades-old problems, but the supplied item offers no technical details, results, or independent confirmation of the scope of that progress. It is framed as an AI-for-science claim rather than a shipped capability or peer-reviewed finding, so the significance cannot be verified from this material.

hackernews · chaos\_emergent · Dec 21, 13:56 · [Discussion](https://news.ycombinator.com/item?id=50990663)

**「Background」** GPT-Ada is the first model offered through OpenAI&\#x27;s Voyager partner program. The work is presented in two preprints that describe using GPT-Ada on modeling an accelerating universe in M-theory and on moving closer to simulating the full Standard Model.

**「Verification and disclosure pressure」** The disputed handling of OpenAI&\#x27;s physics results has already pushed theoretical physicists toward demanding clearer sharing norms: an open letter on sharing AI-company-produced high-energy-physics research was released on 13 November. Separately, a Stanford physicist&\#x27;s Astra-assisted quantum-gravity work drew public criticism from Columbia mathematician Peter Woit, who said the findings did not check out or advance the field, so AI-assisted physics claims should be treated as requiring independent verification.

**「Community Discussion」** Hacker News commenters asked for a physicist to assess how significant the progress is, linked a critical blog response, and criticized the prospect of such tools being restricted to select companies; these are opinions, not evidence about the results.

<details><summary>References</summary>
<ul>
<li><a href="https://openai.com/index/gpt-ada-physics/">GPT-Ada helps physicists make progress on decades-old ...</a></li>
<li><a href="https://www.rdworldonline.com/openai-gpt-ada-theoretical-physics-m-theory-standard-model/">OpenAI&#x27;s GPT-Ada takes on two decades-old physics problems</a></li>
<li><a href="https://physicstoday.aip.org/news/ai-capabilities-in-theoretical-physics-outpace-attempts-to-measure-them">AI capabilities in theoretical physics outpace... - Physics Today</a></li>
<li><a href="https://www.businessinsider.com/stanford-physicist-openai-astra-quantum-gravity-smart-people-say-2026-11">Stanford Physicist Uses OpenAI Astra to Probe... - Business Insider</a></li>

</ul>
</details>

**Tags**: `#AI for science`, `#physics`, `#OpenAI`, `#LLM applications`, `#research claims`

---

<a id="item-tech-news-13"></a>
### [Datasette-files adds file storage to Datasette](https://simonwillison.net/2026/Dec/21/datasette-files/) ⭐️ 6.0/10

Simon Willison introduced datasette-files, a Datasette plugin that adds file storage and management. File content can be stored in a BLOB table, on the filesystem, or in object storage through plugins such as datasette-files-s3. Files can be attached to existing rows, or an uploaded batch can automatically create one row per file. A browser preview is available through Datasette Lite using a pinned plugin commit.

rss · Simon Willison · Dec 21, 20:27

**「Context」** Datasette is a tool for exploring and publishing SQLite databases, and its plugin system lets add-ons extend the core application. SQLite can store binary payloads in BLOB columns, one of the storage options datasette-files exposes alongside the filesystem and external object storage. The separate datasette-files-s3 plugin shows how object storage is supplied through that same plugin mechanism.

**「Impact」** For Datasette users, this provides a way to keep files alongside SQLite-backed data while choosing the storage backend; object-storage use depends on a separate plugin such as datasette-files-s3.

**Tags**: `#datasette`, `#sqlite`, `#file-storage`, `#open-source`, `#plugins`

---

<a id="item-tech-news-14"></a>
### [Liquid AI claims up to 4.5x faster LFM3 on laptops and phones](https://huggingface.co/blog/LiquidAI/lfm3-dflash2) ⭐️ 6.0/10

Liquid AI published a Hugging Face blog post claiming up to 4.5x faster inference for its LFM3 models on laptops and phones using &quot;DFlash2&quot; drafters. The drafters are small companion models that propose tokens for the main model to verify, the speculative-decoding setup DFlash2 refers to. The 4.5x figure is a vendor claim framed as an &quot;up to&quot; best case; the supplied material contains no methodology, device list, batch sizes, baseline throughput, or measured latency, so typical gains on either laptop or phone hardware cannot be assessed from it.

rss · Hugging Face Blog · Dec 21, 18:12

**「Background」** LiquidAI&\#x27;s LFM 3 Drafters collection lists an &quot;LFM 3-1.7B-DFlash2&quot; drafter at 0.3B parameters, indicating DFlash2 is paired with LFM 3 as a smaller draft component. The approach relies on speculative decoding: a lightweight draft model proposes candidate tokens, and the target model verifies them in a single forward pass, sharing the cost of loading the target weights across the tokens verified.

**「Per-chip tuning, vendor benchmarks」** Developers targeting on-device LFM3-1.7B deployment must pick a drafter sized for each specific chip rather than a single configuration: the reported gains are 3.4x on an Apple M5 Max \(1,353 tokens/sec\) and 4.5x on a Samsung Galaxy S26 Ultra \(178 tokens/sec\), so throughput and speedup vary substantially by device. The figures come from Liquid AI&\#x27;s own benchmarks, and the company&\#x27;s separate blog post cites 3.3x for the M5 Max rather than 3.4x, so the exact multiplier should be verified against your own hardware and sampling settings.

<details><summary>References</summary>
<ul>
<li><a href="https://huggingface.co/collections/LiquidAI/lfm3-drafters">LFM 3 Drafters - a LiquidAI Collection</a></li>
<li><a href="https://www.pasteblog.com/b/huggingface/up-to-3-2x-faster-inference-with-lfm2-5-dspark">Up to 3.2x Faster Inference with LFM2.5-DSpark | Pasteblog</a></li>
<li><a href="https://huggingface.co/blog/LiquidAI/lfm3-dflash2">Up to 4.5x faster LFM3 on laptops and phones with DFlash2 ...</a></li>
<li><a href="https://www.liquid.ai/blog/lfm3-dflash2">LFM3-DFlash2: Hardware-Aware Draft Trees for Edge Devices</a></li>

</ul>
</details>

**Tags**: `#on-device inference`, `#LLM optimization`, `#speculative decoding`, `#Liquid AI`, `#Hugging Face`

---

<a id="item-tech-news-15"></a>
### [Linux 7.4 defaults HDMI 2.1 on for some AMD GPUs, adds Snapdragon X2 support](https://www.theverge.com/tech/1060564/linux-7-4-amd-hdmi-2-1) ⭐️ 6.0/10

Linux 7.4 is now available, and it enables HDMI 2.1 Fixed Rate Link support by default on some AMD GPUs, allowing higher resolutions and refresh rates over HDMI 2.1. The feature first arrived in Linux 7.2; it can now be enabled by default because AMD&\#x27;s open-source driver supports variable refresh rate and Auto Low Latency Mode. The release also adds support for several Snapdragon X2 Elite laptops, including the ASUS Zenbook A14, Lenovo Yoga Slim 7x Gen11, and HP EliteBook X G2q 14 AI.

rss · The Verge · Dec 21, 21:42

**「Background」** HDMI 2.1&\#x27;s Fixed Rate Link \(FRL\) is the higher-bandwidth signaling mode needed for resolutions and refresh rates beyond what HDMI 2.0&\#x27;s TMDS link carries. AMD&\#x27;s open-source driver gained HDMI 2.1 FRL support in Linux 7.2 earlier in 2026, but it could not be switched on by default until the driver also handled variable refresh rate and Auto Low Latency Mode, which The Verge reports are now in place. On the Arm side, Qualcomm announced plans a few months before this release to officially support Linux on its Snapdragon X2 laptops, the class of machines Linux 7.4 begins to cover.

**「Impact」** The HDMI 2.1 benefit is limited to owners of the supported AMD GPUs with compatible displays, who need Linux 7.4 or later to get the default-enabled support. Owners of the listed Snapdragon X2 Elite laptops likewise need Linux 7.4 or newer for the added platform support.

**Tags**: `#Linux kernel`, `#AMD GPUs`, `#HDMI 2.1`, `#open-source drivers`, `#Snapdragon X2 Elite`

---

<a id="item-tech-news-16"></a>
### [Instinct becomes first third-party AI agent with approved Amazon shopping integration](https://www.theverge.com/tech/1060096/amazon-shopping-instinct-ai-agent-integration) ⭐️ 6.0/10

Instinct has struck a partnership with Amazon that lets its AI agent include Amazon listings in product recommendations, making it the first third-party personal AI assistant with an approved Amazon shopping integration. Amazon had previously blocked other agents from shopping on its platform, including Meta&\#x27;s Muse, citing privacy and security concerns. The Verge reports that Instinct &quot;appears to have circumvented some of those&quot; concerns, but the available excerpt does not describe the integration&\#x27;s technical terms, the data Instinct receives, or what conditions Amazon attached. Instinct launched its own app earlier this month and is described as a relative underdog among personalized AI agents.

rss · The Verge · Dec 21, 14:00

**「Background」** Amazon had previously blocked third-party AI agents from shopping on its platform, citing privacy and security concerns; Meta&\#x27;s Muse was among those shut out. Instinct, a relative underdog in the personalized AI agent market, launched its own app earlier in December after being removed from WhatsApp, and this partnership is its first approved route into Amazon listings.

**「Access remains selective」** For users, Instinct&\#x27;s assistant can now surface Amazon products in its recommendations, a capability rival assistants such as Meta&\#x27;s Muse still lack on Amazon. For developers, the approval indicates that Amazon listing access is being granted through individual partnerships rather than an open integration path, so competing agent makers have no stated route to comparable access.

**Tags**: `#AI agents`, `#Amazon`, `#e-commerce`, `#platform access`, `#third-party integrations`

---

<a id="item-tech-news-17"></a>
### [Jeff Dean, Andrew Ng and 75 Others Reportedly Oppose Open-Source AI Real-Name Rule](https://www.infoq.cn/article/rWxbbIqlkz0vbFX2DBj5?utm_source=rss&amp;utm_medium=article) ⭐️ 6.0/10

An InfoQ headline reports that Jeff Dean, Andrew Ng, and 75 other signatories are opposing an open-source AI &quot;real-name&quot; requirement, with the headline&\#x27;s framing arguing that AI held by Sam Altman and Dario Amodei is the more dangerous concentration. The item supplied no article body, so the specific policy proposal, the letter&\#x27;s actual wording, its organizers, and where it was filed cannot be verified. The 75 figure and the signatory list come only from the headline and should be treated as a reported claim rather than a confirmed published letter.

rss · InfoQ 中文 · Dec 21, 17:42

**「Background」** Reports identify the letter&\#x27;s target as TRACE, a proposal that would require KYC-style real-name verification for high-capability open models distributed on platforms such as Hugging Face, with heavy fines for non-compliance. Horizon&\#x27;s 16 December digest had reported an Open Intelligence Foundation campaign urging Congress to protect open and open-weight AI; search coverage attributes TRACE to that same foundation, though the earlier item described a broad call to protect open models rather than a specific verification rule.

<details><summary>References</summary>
<ul>
<li><a href="https://radar.suversal.com/event/e073f6c537982">Jeff Dean等75位AI大佬联名反对开源模型“实名制”新规 · AI·RADAR</a></li>
<li><a href="https://openintelligence.foundation/protect-open-models/">2026-12-16 — 呼吁美国国会保护开源与开放权重 AI</a></li>

</ul>
</details>

**Tags**: `#open-source AI`, `#AI regulation`, `#AI safety`, `#policy debate`, `#industry letter`

---

<a id="item-tech-news-18"></a>
### [Microsoft Cloud Outage Prompts Internal &\#x27;Code Red&\#x27; Over Collaboration](https://www.infoq.cn/article/pXFL55BWgN5GlGkTxCt1?utm_source=rss&amp;utm_medium=article) ⭐️ 6.0/10

An InfoQ report says a global Microsoft cloud outage led the company to scrutinize how its engineers collaborate during incidents and to launch an emergency &quot;Code Red&quot; response. The headline cites 11 Teams conversations and 11,000 messages as evidence of a coordination problem. The item supplied here contains only the headline and an outbound link, so the outage&\#x27;s scope, root cause, timing, and the specific claims behind those figures could not be verified.

rss · InfoQ 中文 · Dec 21, 15:00

**「Background」** The supplied item is only a headline and outbound link, but external coverage frames the event around a Microsoft 365 outage in November 2026 that ran nearly 24 hours, after which Microsoft launched an internal &quot;Code Red&quot; programme prioritising service resilience and faster incident recovery. That coverage also ties the programme to a target of global fixes within roughly one hour and points to gateway partitioning and OS lock contention as contributing failure modes. Microsoft&\#x27;s own account of the root cause and the internal collaboration figures are not included in the supplied material, so they remain unverified here.

<details><summary>References</summary>
<ul>
<li><a href="https://gulfbusiness.com/en/2026/tech/microsoft-launches-code-red-overhaul-after-global-microsoft-365-outage/">Microsoft launches “ Code Red ” overhaul after global Microsoft 365...</a></li>
<li><a href="https://newsandnext.com/en/tech/news/microsoft-declares-code-red-after-24-hour-m365-outage-24acd949/">Microsoft Declares Code Red Overhaul Following Nov 12 M365 Outage</a></li>

</ul>
</details>

**Tags**: `#Microsoft`, `#cloud outage`, `#incident response`, `#engineering collaboration`, `#reliability`

---
{% endraw %}
