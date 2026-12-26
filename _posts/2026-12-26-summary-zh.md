---
layout: post
title: "ziancube news daily · 2026-12-26 (ZH)"
date: 2026-12-26
lang: zh
---

{% raw %}
> 从 83 条内容中筛选出 11 条重要资讯。

---

**科技新闻**
1. [vLLM v0.36.0 发布：Qwen4 MoE、FP8-KV 注意力与 Rust 前端](#item-tech-news-1) ⭐️ 8.0/10
2. [Freenet 1.0 发布：Ian Clarke 项目的 Rust 重写版](#item-tech-news-2) ⭐️ 7.0/10
3. [《Grug Brained Developer》再获 Hacker News 讨论](#item-tech-news-3) ⭐️ 7.0/10
4. [日本数字厅系统遭非法访问，约 30 万人信息或外泄](#item-tech-news-4) ⭐️ 7.0/10
5. [Inference Cooperative 的合作社式 AI 推理服务](#item-tech-news-5) ⭐️ 6.0/10
6. [Austin Henley 编程挑战项目清单再引讨论](#item-tech-news-6) ⭐️ 6.0/10
7. [NixOS 用户报告发现伪装成更新服务的后门](#item-tech-news-7) ⭐️ 6.0/10
8. [大众季度亏损 65 亿美元，The Verge 称其为西方车企的预警](#item-tech-news-8) ⭐️ 6.0/10
9. [Ruby 4.1.0 正式发布，官方公告暂未提供发行说明](#item-tech-news-9) ⭐️ 6.0/10
10. [Distrobox 2.0.0 发布：据称改用 Go 重写](#item-tech-news-10) ⭐️ 6.0/10
11. [八家 AI 开发商承诺年底前接受外部安全评估，逾期无罚则](#item-tech-news-11) ⭐️ 6.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [vLLM v0.36.0 发布：Qwen4 MoE、FP8-KV 注意力与 Rust 前端](https://github.com/vllm-project/vllm/releases/tag/v0.36.0) ⭐️ 8.0/10

vLLM 发布 v0.36.0，发布说明称该版本包含 1,055 个提交、427 名贡献者（其中 107 名新贡献者）。该版本新增 Qwen4 MoE 对 NVIDIA、AMD ROCm 和 Intel XPU 的支持，并在 Hopper SM90 上通过 FlashAttention 4 提供原生 FP8-KV 注意力，同时加入 NVFP4 KV cache、CAKE 注意力后端以及 Rust 前端的 Anthropic \`/v1/messages\` 接口。默认 PyPI 安装包和默认 Docker 镜像使用 CUDA 13.2（Python 3.14），ROCm 镜像为 ROCm 10.1（Python 3.14），CUDA wheel 采用 \`cp311-abi3\` 标签。

github · khluu · 12月25日 10:21

**「背景」** vLLM 是开源的 LLM 推理与服务引擎，用户主要通过 PyPI 上的 Python wheel 或预构建的 Docker 镜像（CUDA、ROCm、XPU、CPU 等平台）部署。它的注意力后端与 KV cache 决定解码阶段如何复用已算出的 key/value 张量，因此本次发布中列出的 FlashAttention 4 FP8-KV 注意力、新的 \`--attention-backend CAKE\` 以及 NVFP4 KV cache，都落在这一层：这些改动只有在部署侧更换镜像或 wheel、并显式选择对应后端或 KV cache 数据类型时才会生效。

**「升级影响」** 升级方需按新默认环境调整部署：PyPI 与默认 Docker 镜像基于 CUDA 13.2 和 Python 3.14，ROCm 镜像基于 ROCm 10.1 和 Python 3.14，CUDA wheel 为 \`cp311-abi3\`；仍依赖旧 CUDA 或 Python ABI 的环境应先验证镜像和 wheel 兼容性，再切换生产服务。

**标签**: `#vLLM`, `#LLM inference`, `#attention`, `#KV cache`, `#release`

---

<a id="item-tech-news-2"></a>
### [Freenet 1.0 发布：Ian Clarke 项目的 Rust 重写版](https://freenet.org/about/news/freenet-1-0/) ⭐️ 7.0/10

去中心化网络项目 Freenet 发布了 1.0 版本，官方公告页面标注日期为 2026 年 12 月 25 日。由于提供的材料仅有公告标题和社区讨论，具体的功能清单、性能数据与支持平台未获独立核实。评论者指出，这并不是 2000 年代初的那套 Freenet：旧代码库数年前已更名为 Hyphanet，另一项目 Locutus 则接手了 Freenet 这个名字，而新的 1.0 是同一起始人 Ian Clarke 麾下用 Rust 重写的实现，旧版则用 Java。有用户查看后表示该平台基于 WebAssembly 构建。

hackernews · theanonymousone · 12月25日 18:01 · [社区讨论](https://news.ycombinator.com/item?id=51052051)

**「背景」** Freenet 最初由 Ian Clarke 于 1999 年在爱丁堡大学开发，目标是在匿名的前提下实现信息的发布与检索；据维基百科记载，该项目以 Hyphanet 之名自 2000 年起持续开发，2008 年的 0.7 版引入了 darknet 模式。社区评论进一步指出，旧项目数年前改名为 Hyphanet，Locutus 项目则改用 Freenet 这一名称，Freenet 1.0 是同一作者主导的 Rust 重写版本——这一名称与代码谱系说明来自评论者，而非本次发布的官方表述。

**「实际影响」** 一位 macOS 用户报告了具体的卸载困扰：执行 \`freenet service uninstall\` 后服务仍在运行，关闭 Mac 应用也无法停止，最终需要手动清理 Freenet 留下的 root 权限符号链接。对于在个人机器上试装的用户，这意味着安装前应确认自己能否接受后台服务与提权文件的存在。

**「社区讨论」** 争论最集中的一点是匿名性是否仍是这类项目的立身之本：一位评论者认为，如果 Freenet 不能提供强匿名，它在所依托的“真实互联网”面前几乎没有独特价值，同时强调匿名既滋生违法内容，也是真正言论自由的前提，两者无法分割。另有评论者从首页设计判断其界面带有明显的 Claude 风格，因而质疑项目中有多少内容由 AI 生成、人类审查又有多少。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Hyphanet">Hyphanet - Wikipedia</a></li>
<li><a href="https://news.ycombinator.com/item?id=51052051">Freenet 1 . 0 : Freenet is a decentralized replacement for... | Hacker News</a></li>

</ul>
</details>

**标签**: `#freenet`, `#peer-to-peer`, `#decentralized networks`, `#anonymity`, `#open source`

---

<a id="item-tech-news-3"></a>
### [《Grug Brained Developer》再获 Hacker News 讨论](https://grugbrain.dev/) ⭐️ 7.0/10

《The Grug Brained Developer》是一篇以幽默口吻讨论软件复杂度和工程判断的编程哲学文章，核心主张是保持软件简单、控制复杂度。它在 Hacker News 上引发讨论，评论者多持肯定态度；此次条目没有提供新版本、工具或可独立验证的新技术结果。

hackernews · tosh · 12月25日 13:35 · [社区讨论](https://news.ycombinator.com/item?id=51049398)

**「背景」** 《The Grug Brained Developer》是一篇 2022 年发布在 grugbrain.dev 的编程随笔，全文以“洞穴人程序员”的蹩脚口吻写作，核心论点是复杂度是软件开发的头号敌人，主张简单、直白、慎用抽象，并把“complexity very, very bad”之类的说法当作反复出现的口头禅。据一段访谈介绍，作者是 htmx 的创造者 Carson Gross；该书后来还出版了纸质版。因此这次登上 Hacker News 属于旧文被重新翻出讨论，并非新的发布或版本更新。

**「社区讨论」** 有评论者认同“复杂度非常糟糕”，并建议初级开发者设想代码五年后由他人维护，从而写得更简单、更显式；也有人提出反向观点，认为许多意大利面式代码库源于抽象和架构不足，而非抽象过多。另有评论称，这篇文章应是初级程序员入职时首先阅读的材料。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://grugbrain.dev/">The Grug Brained Developer</a></li>
<li><a href="https://www.youtube.com/watch?v=V_RL9CN02WU">The Grug Brained Developer (the book) - YouTube</a></li>
<li><a href="https://isaacadjei.me/consumed/articles/the-grug-brained-developer">Consumed | The Grug Brained Developer | Isaac Adjei</a></li>

</ul>
</details>

**标签**: `#software engineering`, `#complexity`, `#software design`, `#programming philosophy`, `#developer culture`

---

<a id="item-tech-news-4"></a>
### [日本数字厅系统遭非法访问，约 30 万人信息或外泄](https://www.digital.go.jp/press/20261225_01) ⭐️ 7.0/10

日本数字厅 12 月 25 日表示，其运营的 Mynaportal 电子申请系统和法人设立一站式服务遭到外部非法访问，约 30 万人的姓名、住址等信息可能外泄。其中涉及约 9000 人的个人编号和 1.1 万人的账户号码。数字厅 12 月 19 日检测到异常并当天停用相关服务，目前尚未确认二次损害，目标是最早明年 1 月恢复服务，并称上述数字可能随调查变动。

telegram · zaihuapd · 12月25日 09:10

**「背景：Mynaportal 与个人编号」** 个人编号（My Number）是日本用于关联税务、社会保障等行政手续的居民标识，Mynaportal 则是数字厅运营的线上门户，用户以个人编号登录办理各类电子申请；法人设立一站式服务同样依托该厅的政务系统运行。正因这些服务以个人编号和账户为登录与身份关联基础，一旦发生外部非法访问，可能外泄的不只是联系方式，还包括个人编号本身和账户号码，这也解释了本次通报中为何单列这两类数据。

**「对用户的实际影响」** 受影响最直接的是可能被泄露个人编号（约 9000 人）和账户号码（约 1.1 万人）的约 30 万用户：泄露的信息可能被用于冒充身份或实施诈骗，数字厅表示，目前尚未确认出现二次损害，这意味着风险仍处于“可能外泄”的状态，因此这些用户需要留意官方通知，并对以数字厅或 My Number 名义索要信息、验证账户的可疑联系保持警惕。与此同时，自 12 月 19 日起，依赖 Mynaportal 的电子申请和法人设立一站式服务已经停用，个人行政手续和公司注册申请在这段时间内都无法在线办理；数字厅计划在明年 1 月尽早恢复服务。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.itmedia.co.jp/enterprise/articles/2612/25/news090.html">マイナポータル関连システムに不正アクセス、约30万人分漏えいか 中断...</a></li>
<li><a href="https://news.web.nhk/newsweb/na/nd-20261225de97443">マイナポータル不正アクセス 约30万人分 情报漏えいか | NHKニュース</a></li>
<li><a href="https://security-karte.jp/incidents/digital-agency-mynaportal-2026/">マイナポータル（デジタル庁）の情报漏えい（2026年・约30万人）原因...</a></li>

</ul>
</details>

**标签**: `#cybersecurity`, `#data breach`, `#Japan digital government`, `#Mynaportal`, `#personal information`

---

<a id="item-tech-news-5"></a>
### [Inference Cooperative 的合作社式 AI 推理服务](https://docs.inference.coop/) ⭐️ 6.0/10

根据其文档站点，Inference Cooperative 以合作社模式提供 AI 推理服务，面向希望减少对集中式推理提供商依赖的开发者和组织；创始人在 Hacker News 讨论中以 AMA 形式出现。当前公开材料没有给出模型清单、定价、算力来源或正式可用性，因此它更像是已公开文档的服务，而非可独立验证的技术发布。讨论中的关键疑问是：如果服务依赖外部供应商，合作社如何让成员掌握基础设施，而不是只做转售中介。

hackernews · ntnsndr · 12月25日 15:49 · [社区讨论](https://news.ycombinator.com/item?id=51050669)

**「背景」** “合作社”在这里指由成员共同拥有并按成员投票治理的组织，而非由外部股东控制的公司。根据 Inference Cooperative 的网站和文档，成员按滑动费率缴纳会费，获得统一的聊天界面和开发者 API，并可就选用哪些模型与供应商、如何调整价格等事项投票；其架构是由服务器聚合多家供应商，再向成员提供聊天和 API 服务。

**「影响」** 有评论者提到服务涉及三家外部提供商；对考虑采用的团队来说，最直接的评估点是供应商锁定：在合作社未说明是否自购硬件、上游供应商身份和退出条款前，需把断供、涨价和迁移成本纳入架构选择，而不能只依据合作社治理承诺。

**「社区讨论」** 讨论的核心分歧是合作社是否真正掌握生产资料：gonzalohm 质疑若依赖三家外部提供商，用户仍会受断供或涨价牵制，并追问合作社是否自购硬件；另一位评论者则希望出现类似 OpenRouter 的分布式模式，让个人硬件在优先自用前提下获得收益。成员 kookster 和 NickNaraghi 对治理推进和创始人背景给出正面评价，但这些属于支持者意见，并非独立验证。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://inference.coop/">Inference Cooperative — AI , governed together</a></li>
<li><a href="https://docs.inference.coop/">Inference Cooperative docs</a></li>
<li><a href="https://aiuseflow.com/t/inference-cooperative.html">Inference Cooperative : Features &amp; Alternatives | AIUseFlow</a></li>

</ul>
</details>

**标签**: `#AI inference`, `#cooperatives`, `#AI infrastructure`, `#governance`, `#community discussion`

---

<a id="item-tech-news-6"></a>
### [Austin Henley 编程挑战项目清单再引讨论](https://austinhenley.com/blog/challengingprojects.html) ⭐️ 6.0/10

Austin Henley 2019 年的文章《Challenging projects every programmer should try》再次出现在 Hacker News，引发围绕编译器、解释器和 CPU 模拟器等练手项目的讨论。它是项目建议清单，并非新版本或技术发布；当前材料未提供文章正文，讨论主要来自 Hacker News 评论。

hackernews · azhenley · 12月25日 18:26 · [社区讨论](https://news.ycombinator.com/item?id=51052301)

**「背景」** 这是 Austin Henley 于 2019 年发布的一份清单，列举了值得程序员挑战的自选项目，其中常被提及的类型包括编写解释器、编译器以及 CPU/游戏机模拟器；这类练习的价值在于把词法语法解析、寄存器与寻址模式、内存与指令执行等平时被抽象掉的机制拆开来看。此次在 Hacker News 上出现的是这篇旧文的重新流传，而非新发布的项目或工具，因此相关讨论集中在用它做项目式学习、以及如何把它当作求职时的作品证明。

**「社区讨论」** 多位评论者把解释器、编译器和 CPU 模拟器视为高价值的练手项目：有人建议从 6502 模拟器入手理解操作码、寄存器和寻址模式，也有人用约 3,000 行的解释器作为求职作品，并称这帮助自己进入软件工程行业。入门语言上存在分歧，一位评论者认为 BASIC 很难解析、建议改用 Scheme，另一位则说自己对词法/语法解析不感兴趣，真正投入的是闭包、垃圾回收和类型检查。

**标签**: `#programming education`, `#side projects`, `#compilers`, `#emulators`, `#software engineering careers`

---

<a id="item-tech-news-7"></a>
### [NixOS 用户报告发现伪装成更新服务的后门](https://discourse.nixos.org/t/found-a-backdoor-on-my-nixos-laptop-disguised-as-a-nix-update-service/80793) ⭐️ 6.0/10

NixOS 论坛上一位用户称，其笔记本电脑上发现了一个伪装成 Nix 更新服务的后门。目前公开信息只有这一则用户报告，未说明受影响系统的数量，也没有证据表明攻击来自 NixOS 官方渠道。有评论者判断，相关程序可能是静态链接的 Go 二进制文件；如果由用户自行安装，它同样可以运行在其他 Linux 发行版上，因此讨论焦点落在“curl \| sh”等不安全安装脚本，以及随意执行外部二进制的风险上。

hackernews · aendruk · 12月25日 14:59 · [社区讨论](https://news.ycombinator.com/item?id=51050196)

**「背景」** NixOS 以声明式配置和 \`/nix/store\` 包管理著称，但这并不阻止用户从系统外运行第三方二进制或安装脚本；评论者因此质疑该事件是否真与 NixOS 官方渠道有关。原帖后续更新称，涉事的 \`fwupd.service\` 本身就是恶意程序，并未出现在原帖作者的配置中，也不应是用户级服务，这指向本机非 Nix 组件的感染，而非已证实的 NixOS 供应链被攻破。

**「社区讨论」** 评论者质疑此事是否应归咎于 NixOS 本身：wint3rmute 和 tiffanyh 认为后门可能来自用户安装的恶意软件，不能据此推断 NixOS 不安全；cromka 则把责任指向广泛流行的“curl \| sh”安装方式。另有 y-c-o-m-b 提到，ClamAV 似乎未检出该恶意程序，并对从官方仓库之外安装软件表示担忧。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://discourse.nixos.org/t/found-a-backdoor-on-my-nixos-laptop-disguised-as-a-nix-update-service/80793">Found a backdoor on my NixOS laptop disguised as a &quot; nix - update ...&quot;</a></li>

</ul>
</details>

**标签**: `#Linux security`, `#supply chain security`, `#NixOS`, `#malware`, `#install scripts`

---

<a id="item-tech-news-8"></a>
### [大众季度亏损 65 亿美元，The Verge 称其为西方车企的预警](https://www.theverge.com/transportation/1058612/vw-china-ev-crisis-western-automakers-warning) ⭐️ 6.0/10

大众汽车集团正陷入严重危机：The Verge 的这篇分析文章称其录得 65 亿美元季度亏损，并面临“光靠钱解决不了”的生存威胁；文章还提到，有人甚至质疑它能否在明年迎来 90 周年。文章将当前局面与 2015 年“柴油门”对比：那起排放检测作弊丑闻带来 333 亿美元罚款，却没有击垮其核心业务。The Verge 的核心论点是，大众是中国电动车产业冲击下西方车企处境的“煤矿里的金丝雀”，但所给摘录在此处被截断，文章关于技术竞争和行业影响的具体论证未能完整呈现。

rss · The Verge · 12月25日 12:00

**「背景」** 大众并非第一次遭遇足以动摇公司的监管危机：2015 年美国环保署发现大众柴油发动机能识别排放测试并切换至更清洁的运行模式，随后大众为此承担了约 333 亿美元罚款。据 The Verge 的这篇分析，那次「柴油门」虽然代价高昂，却始终没有击穿大众的核心业务，而当前的 65 亿美元季度亏损被描述为性质不同的生存性威胁。

**「影响」** 对大众集团而言，最直接的后果是重组压力上升：路透称，保时捷股份减记和中国市场疲软令其第三季度亏损加深，并加大了重组的压力。公司还需同时应对美国关税和电动车利润偏低的问题，这使其成本削减与业务调整更难回避。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://apnews.com/article/volkswagen-germany-earns-loss-379b30141c099afffec03b6a972091f7">Volkswagen reports $6.5 billion loss for third quarter | AP News</a></li>
<li><a href="https://www.usnews.com/news/business/articles/2026-10-29/volkswagen-posts-6-5-billion-quarterly-loss-as-china-slump-porsche-writedown-weigh-on-bottom-line">Volkswagen Posts $6.5 Billion Quarterly Loss as China Slump ...</a></li>
<li><a href="https://www.reuters.com/world/china/volkswagen-loss-widens-more-than-expected-q3-raising-restructuring-stakes-2026-10-29/">Volkswagen posts deepest loss since Dieselgate on Porsche ...</a></li>

</ul>
</details>

**标签**: `#electric vehicles`, `#Volkswagen`, `#China`, `#automotive industry`, `#industry analysis`

---

<a id="item-tech-news-9"></a>
### [Ruby 4.1.0 正式发布，官方公告暂未提供发行说明](https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/) ⭐️ 6.0/10

Ruby 官方站点 ruby-lang.org 于 2026 年 12 月 25 日发布公告，宣布 Ruby 4.1.0 发布。该公告目前只包含指向讨论页的链接，没有附带发行说明、新特性清单、性能数据或兼容性说明。因此，本次发布的具体变更内容、升级要求和适用范围在现有信息中无法确认。该消息来自官方渠道，属于已宣布的发布，但公告本身尚未提供可供评估的技术细节。

rss · Lobsters · 12月25日 13:56

**「发布公告的惯例」** Ruby 的正式版本发布公告通常会一并说明新特性，例如 Ruby 3.1.0 的公告就把实验性的进程内 JIT 编译器 YJIT 列为主要变化。此次 4.1.0 的条目只包含一个指向 Lobste.rs 评论页的链接，没有附带发布说明，因此仅凭现有材料无法判断它相对 4.0 系列改动了什么、是否涉及兼容性或弃用变化。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.ruby-lang.org/ja/news/2021/12/25/ruby-3-1-0-released/">Ruby 3. 1 . 0 リリース | Ruby</a></li>

</ul>
</details>

**标签**: `#Ruby`, `#programming languages`, `#software releases`, `#open source`

---

<a id="item-tech-news-10"></a>
### [Distrobox 2.0.0 发布：据称改用 Go 重写](https://www.phoronix.com/news/Distrobox-2.0-Released) ⭐️ 6.0/10

Distrobox 2.0.0 已发布，Phoronix 的报道标题称该版本已改用 Go 重写。除版本号和重写语言外，目前提供的源内容只有标题与链接，尚未给出兼容性要求、迁移说明或具体功能变更，因此这些细节仍待项目文档确认。对使用 Distrobox 管理容器化 Linux 环境的用户来说，这是一次需要核实的重大版本更新。

rss · Lobsters · 12月25日 12:41

**「背景」** Distrobox 让用户能在终端里通过容器运行任意 Linux 发行版，并与宿主系统共享家目录与硬件设备，此前它的全部功能由 POSIX shell 脚本实现。据 2.0.0 发布说明，这次改成了单一的 Go 二进制文件，配套正式测试套件；在经历五个候选版本、与 shell 实现对照测试数月后，v2 才成为稳定版。

**「升级前需注意的参数解析回归」** 在 2.0 系列的候选版本测试中，\`distrobox enter\` 若把 \`--additional-flags\` 放在容器名之后就会报错，属于参数解析不一致的回归；这直接破坏了 Ptyxis 通过 \`agent/ptyxis-distrobox-container.c\` 传入该标志做 TTY 重定向的集成。依赖“容器名后接附加参数”写法的脚本或桌面集成，在升级到 2.0.0 前应改用前置参数顺序或先做验证。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://whatsnew.fyi/product/distrobox/releases/2.0.0">Distrobox 2.0.0 release notes · What&#x27;s New</a></li>
<li><a href="https://www.linuxfordevices.com/tutorials/linux/install-use-distrobox">Distrobox Kali Linux: Run Kali in a container on any... - LinuxForDevices</a></li>
<li><a href="https://github.com/89luca89/distrobox/issues/2160">[Error] Inconsistent argument parsing for ` distrobox enter` in...</a></li>

</ul>
</details>

**标签**: `#distrobox`, `#go`, `#open-source`, `#containers`, `#release`

---

<a id="item-tech-news-11"></a>
### [八家 AI 开发商承诺年底前接受外部安全评估，逾期无罚则](https://www.siliconreport.com/trump-asked-frontier-model-forum-to-hire-lawyers-the-information-reports) ⭐️ 6.0/10

OpenAI、谷歌、Meta、英伟达等八家 AI 开发商承诺在 12 月 31 日前让外部机构评估其安全控制，但前沿模型论坛周三发布的更新没有为逾期设定任何罚则。该协议由特朗普于 9 月发起，属自愿性质。据 The Information 报道，特朗普政府还要求该论坛聘请外部律师协调合规。

telegram · zaihuapd · 12月25日 16:00

**「背景」** 前沿模型论坛（Frontier Model Forum）是主要 AI 开发商共同参与的安全协作组织，其官网称已设立专门委员会，负责召集白宫相关超智能协议与前沿责任联合承诺的签署方。本次承诺由特朗普于 9 月发起的自愿性安全协议延续而来，论坛在周三的更新中公布了进展情况。此前类似的多公司 AI 协议同样只规定审计安排，未设置罚则、监管机构或公开报告时间表，因此其实际效果取决于企业是否自愿履行。

**「影响」** 由于承诺属自愿且逾期没有罚则，错过 12 月 31 日不会触发协议层面的处罚；这几家开发商仍需安排外部机构审查安全控制，而论坛还需按报道所述聘请外部律师协调合规。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.frontiermodelforum.org/">Frontier Model Forum</a></li>
<li><a href="https://www.theamericanquorum.com/six-firm-ai-accord-audits-no-penalties.md">theamericanquorum.com/six-firm-ai-accord-audits- no - penalties .md</a></li>

</ul>
</details>

**标签**: `#AI safety`, `#AI regulation`, `#Frontier Model Forum`, `#voluntary commitments`, `#tech policy`

---
{% endraw %}
