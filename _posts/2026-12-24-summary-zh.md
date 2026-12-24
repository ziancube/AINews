---
layout: post
title: "ziancube news daily · 2026-12-24 (ZH)"
date: 2026-12-24
lang: zh
---

{% raw %}
> 从 114 条内容中筛选出 17 条重要资讯。

---

**科技新闻**
1. [普通 Rust 与 CPU SIMD 对标优化 CUDA](#item-tech-news-1) ⭐️ 8.0/10
2. [Paged Out 第 10 期发布：短篇技术文章合集](#item-tech-news-2) ⭐️ 7.0/10
3. [Shellvetica：把字体变成交互式 Shell 的创意项目](#item-tech-news-3) ⭐️ 7.0/10
4. [逆向工程 1980 年代播放圣诞曲的微型芯片](#item-tech-news-4) ⭐️ 7.0/10
5. [Firecracker 与 gVisor 的 AI Agent 沙箱隔离对比](#item-tech-news-5) ⭐️ 7.0/10
6. [Claude Code 作者称 Claude 已编写 Anthropic 近 100% 的合并代码](#item-tech-news-6) ⭐️ 7.0/10
7. [Quanta 报道某旗舰假说被证伪，具体细节尚未披露](#item-tech-news-7) ⭐️ 7.0/10
8. [Cloudflare 推出 TEPD 多模态推理拆分架构](#item-tech-news-8) ⭐️ 7.0/10
9. [Claude 5.6 结构化 JSON 输出不再保证，失败仍计费](#item-tech-news-9) ⭐️ 7.0/10
10. [中国发布汽车强制性国标：关键功能须保留实体操纵件](#item-tech-news-10) ⭐️ 7.0/10
11. [智谱 GLM-5.4 在 Hugging Face 开源，采用 Loop Transformer 架构](#item-tech-news-11) ⭐️ 7.0/10
12. [苹果修复证书验证漏洞，影响 27.3.1 前 iOS/macOS](#item-tech-news-12) ⭐️ 7.0/10
13. [Nature 称大模型虚构引文会扭曲科学记录](#item-tech-news-13) ⭐️ 7.0/10
14. [Show HN：追踪 HN 对 AI 实验室与模型的情感](#item-tech-news-14) ⭐️ 6.0/10
15. [SkyMall 的 IPv4 地址后来去了哪里](#item-tech-news-15) ⭐️ 6.0/10
16. [特斯拉向私人买家交付首辆无方向盘 Cybercab](#item-tech-news-16) ⭐️ 6.0/10
17. [Anthropic 发布 Opus 5.6 与 Sonnet 5.6，同时限制数学等敏感领域协助](#item-tech-news-17) ⭐️ 6.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [普通 Rust 与 CPU SIMD 对标优化 CUDA](https://www.vectorware.com/blog/beating-cuda-with-ordinary-rust/) ⭐️ 8.0/10

Vectorware 博客的一篇文章展示了如何用普通 Rust 配合 CPU SIMD，在特定基准负载上达到与优化 CUDA 实现相当的性能；文章的重点不是发布新的运行时或库，而是演示这种实现路径。讨论区里有人把示例移植到 C++26 的 std::simd，报告两者校验和均为 66468411924，耗时约为 C++ 5.0–5.2 秒、Rust 5.2–5.8 秒。该移植同时指出，Rust 的 portable SIMD 仍需启用 \#\!\[feature\(portable\_simd\)\]、依赖 nightly，而 std::simd 已进入 C++26 标准。

hackernews · solaarphunk · 12月23日 16:29 · [社区讨论](https://news.ycombinator.com/item?id=51025260)

**「背景」** 这项比较的直接参照是 CUDASW++ 4.0：Horizon 的早前摘要将该工作描述为“安全 Rust 仅用 std::thread 和 std::simd”就相对这一手工优化 CUDA 库取得 18% 优势的案例 \[tool-1-1\]。理解其性能论证的一个关键概念是 SIMD 映射——有评论指出 GPU warp 本质上相当于 CPU 的向量单元，因此按 CPU 向量化而非 CUDA 的“每线程即 SIMT lane”模型来组织代码会更自然。另一个前提是工具链现状：Rust 侧的可移植 SIMD 仍需 \#\!\[feature\(portable\_simd\)\]、只能在 nightly 使用，而 C++26 已把 std::simd 纳入标准，这会影响跨语言复现与可移植性。

**「复现时的工具链限制」** 对想复现该方案的开发者而言，最直接的门槛在工具链：一位评论者将示例移植到 C++26 的 std::simd 后报告，两者校验和相同（66468411924）、耗时相近（C++ 为 5.0–5.2 秒，Rust 为 5.2–5.8 秒），并指出 Rust 版本需启用 \#\!\[feature\(portable\_simd\)\]、只能在 nightly 编译，而 std::simd 已进入 C++26 标准。若项目必须使用稳定版 Rust，这条可移植 SIMD 路径目前无法直接采用；Rust 文档也说明 portable SIMD 不保证每个操作映射为单条指令，实际性能仍取决于目标平台。

**「社区讨论」** 评论中，shermantanktop 反驳“线程越多越好”的建议，认为线程过多会造成上下文切换抖动，关键是让独立工作块与核心数匹配。JonChesterfield 则强调 GPU warp 本质上就是 CPU 向量单元，按这个模型理解比 CUDA 的 SIMT lane 模型更顺畅。

<details><summary>参考链接</summary>
<ul>
<li>VectorWare Claims Safe Rust Beats Optimized CUDA Library by 18% | LDS</li>
<li><a href="https://doc.rust-lang.org/std/simd/index.html">std::simd - Rust</a></li>

</ul>
</details>

**标签**: `#Rust`, `#CUDA`, `#SIMD`, `#CPU performance`, `#GPU computing`

---

<a id="item-tech-news-2"></a>
### [Paged Out 第 10 期发布：短篇技术文章合集](https://pagedout.institute/download/PagedOut_010.pdf) ⭐️ 7.0/10

Paged Out 第 10 期已以 PDF 形式发布，收录多篇短篇技术文章，主题包括 Windows 命名空间、跨语言命令行解析、世嘉 Genesis 游戏中伪随机数生成器的缺陷以及椭圆曲线。该期是技术爱好者杂志的合集，不是某个产品版本、标准或政策变更。Hacker News 讨论中的读者称其中若干一页文章很有教学价值，并特别提到跨语言命令行解析和 PRNG 分析。

hackernews · Lobsters · 12月23日 20:57 · [社区讨论](https://news.ycombinator.com/item?id=51028780)

**「背景」** Paged Out\! 是一本免费的实验性技术杂志，采用“一篇文章一页”的格式，内容覆盖编程技巧、黑客与安全、复古和现代计算机、电子学与 demoscene 等。其投稿也按这种非传统版式组织，因此第 10 期呈现的是一组短小、独立的技术文章，而非围绕单一主题的长篇报道。

**「影响」** 对系统程序员而言，其中关于 Windows 命名空间的讨论有直接参考价值：评论指出 \`\\\\?\\\` 扩展长度前缀可用于多数但非全部 Win32 文件 API，因此在移动 DLL 或调用 \`LoadLibrary\` 等场景中应按具体 API 验证路径处理。

**「社区讨论」** 有评论者称，从这期中几篇一页文章学到的计算机知识比过去一个月在 Hacker News 上还多；也有人把《Command Line Parsing as a Cross-Language Idiom》称为“宝石”并表示要背下来。另有读者指出，关于世嘉 Genesis《Monopoly》PRNG 的文章提到无法掷出 \(2,2\) 和 \(3,3\)，但这不影响掷出对子或进出监狱的概率比例，并有人希望这类由真人创作的怪异小杂志不要被 AI 内容取代。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://pagedout.institute/">Paged Out !</a></li>
<li><a href="https://pagedout.institute/?page=writing.php">Writing Articles ⁂ Paged Out !</a></li>
<li><a href="https://www.linkedin.com/company/paged-out">Paged Out ! Institute | LinkedIn</a></li>

</ul>
</details>

**标签**: `#systems programming`, `#programming languages`, `#random number generation`, `#elliptic curves`, `#technical zine`

---

<a id="item-tech-news-3"></a>
### [Shellvetica：把字体变成交互式 Shell 的创意项目](https://eieio.games/shellvetica/) ⭐️ 7.0/10

Shellvetica 是一个创意编程项目，把 TrueType 字体做成可交互的、类似 shell 的环境，并在浏览器中提供演示。它看起来能接受命令并显示输出，但本质上是伪装成 shell 的响应式数据模型，而不是执行真实系统命令的终端。有评论者称该项目未使用 HarfBuzz 或 WebAssembly；现有材料没有给出更具体的实现细节。演示对输入格式有要求：常规换行可能不生效，单行命令可以正常工作。

hackernews · Lobsters · 12月23日 17:13 · [社区讨论](https://news.ycombinator.com/item?id=51025885)

**「背景」** TrueType/OpenType 字体可以通过字形替换（如连字和上下文替换）把特定字符序列显示成不同字形，而无需在字体内运行通用脚本。Shellvetica 利用的就是这一机制：当输入匹配到命令时，字体会把该字符序列渲染成命令及对应输出，项目页面称其支持 cut、grep、ed 等基础 Unix 操作。因此它呈现的是字体层面的模拟交互，而不是一个通用的 shell 或脚本运行时。

**「使用提示」** 想上手的人应把命令写成单行：有评论者用普通换行执行 \`echo hi &gt; example.txt\` 后读取失败，改用 \`echo hi &gt; art/example.txt; cd art; cat example.txt\` 这类分号串联写法才成功。

**「社区讨论」** 评论者大多把它当作有趣的技术演示：有人称其“疯狂”，也有人追问字体如何实现脚本化。xg15 描述了它的响应式特性——修改上游的 \`echo foo\` 或重定向文件名，下游输出会立即更新；pimlottc 则报告了换行输入导致重定向失败、改用单行后成功的使用经验。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://eieio.games/shellvetica/">The Shellvetica Font Operating System - eieio.games</a></li>
<li><a href="https://news.ycombinator.com/item?id=51025885">Shellvetica | Hacker News</a></li>

</ul>
</details>

**标签**: `#TrueType fonts`, `#shell emulation`, `#font shaping`, `#browser demos`, `#creative coding`

---

<a id="item-tech-news-4"></a>
### [逆向工程 1980 年代播放圣诞曲的微型芯片](http://www.righto.com/2021/12/reverse-engineering-tiny-1980s-chip.html) ⭐️ 7.0/10

一篇最初发表于 2021 年的文章此次以 Hacker News 条目形式出现，对一颗用于播放圣诞曲调的 1980 年代微型芯片进行逆向分析，面向对硬件拆解和嵌入式系统感兴趣的读者。它属于回顾性技术写作，而非新产品或新发现；由于原始正文未随条目提供，芯片型号、厂商及具体电路测量结果均无法核实。

hackernews · hasheddan · 12月23日 20:02 · [社区讨论](https://news.ycombinator.com/item?id=51028154)

**「背景」** 这类芯片把一段固定旋律的音符和控制逻辑直接固化在硅片上，属于用途单一的定制芯片，常见于音乐贺卡、电子门铃等廉价消费产品。2021 年的这篇逆向工程文章从芯片的版图和逻辑结构入手，还原它如何用极少的晶体管产生圣诞旋律。评论中有人提到，设计者用移位寄存器来节省晶体管，芯片上还保留着测试用的连接点。

**「社区讨论」** 评论区里，一位软件从业者表示这类微型器件的隐藏复杂度令人着迷，并提到芯片用移位寄存器节省晶体管、还带有测试连接点，同时猜测 1980 年代的设计可能采用手工版图。其他评论者则分享了同类音频贺卡芯片被改装为电子茶蜡闪烁控制器、俄罗斯电子俱乐部的音乐门铃以及汽车开门提示音等经历。

**标签**: `#hardware reverse engineering`, `#vintage chips`, `#embedded systems`, `#silicon teardown`

---

<a id="item-tech-news-5"></a>
### [Firecracker 与 gVisor 的 AI Agent 沙箱隔离对比](https://e2b.dev/resources/firecracker-vs-gvisor-for-ai-agent-sandboxes) ⭐️ 7.0/10

E2B 发布了一篇面向 AI agent 沙箱构建者的技术对比，聚焦 Firecracker 与 gVisor 在隔离、性能和运维上的取舍。由于提供的材料没有原文正文，文章自身的测试方法和结论无法核实；可用的技术细节主要来自 Hacker News 讨论。讨论中，tptacek 认为 Firecracker 因向多租户工作负载暴露更少的共享内核而隔离更强，而其他实践者报告 gVisor 的运维摩擦较低、性能开销则随负载从约 5% 到 2–2.6 倍不等。该文属于厂商关联来源，不能替代独立基准测试。

hackernews · rtam07 · 12月23日 19:56 · [社区讨论](https://news.ycombinator.com/item?id=51028083)

**「背景」** Firecracker 通过硬件虚拟化给不可信代码一个独立的 guest 内核，gVisor 则在用户态用 Go 实现内核来拦截系统调用；两者防御的故障类型和付出的成本并不相同。Fly.io 自 2020 年起公开讨论工作负载隔离并最终选用 Firecracker，其后的对比材料也把这一区别作为核心。

**「影响」** 对在多租户环境中运行不可信 agent 代码的团队，运行时选择会直接改变隔离边界与任务延迟；讨论中的差异表明应先用自身工作负载对 gVisor、Firecracker 或 Kata 做基准测试，再决定是否接受相应开销。

**「社区讨论」** HN 讨论的核心分歧在于隔离强度与性能开销的优先级：tptacek 认为 Firecracker 的共享内核更少、隔离更强，tomp 也推荐 Firecracker 并称其支持快速迁移和 Docker-in-Docker。smashed 报告 gVisor 在其上千次容器创建/销毁测试中问题最少且约慢 5%，Sinidir 则在 Python 测试套件中测到 gVisor 慢 2–2.6 倍并改用 Kata；这些数字来自各自环境，不能直接横向比较。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://fly.io/blog/sandboxing-and-workload-isolation/">Sandboxing and Workload Isolation · The Fly Blog</a></li>
<li><a href="https://fly.io/learn/firecracker-vs-gvisor/">Firecracker vs gVisor: How Each Isolates Untrusted Code, and ...</a></li>

</ul>
</details>

**标签**: `#sandboxing`, `#Firecracker`, `#gVisor`, `#AI agents`, `#virtualization`

---

<a id="item-tech-news-6"></a>
### [Claude Code 作者称 Claude 已编写 Anthropic 近 100% 的合并代码](https://simonwillison.net/2026/Dec/23/boris-cherny/) ⭐️ 7.0/10

Claude Code 作者 Boris Cherny 在 12 月 21 日的博文中称，Claude Code 于 2025 年 2 月发布时，Claude 只编写了 Anthropic 合并代码中的低个位数百分比；十五个月后这一比例超过 80%，而“如今”已接近 100%，他本人一年多以来自述没有手写过一行代码。他还称团队早期制定的六个月路线图需要 4–6 个月才能完成，之后依次缩短到 2–3 个月和一个月，如今已放弃长期路线图，转而改进迭代流程、确定下一步要构建什么。以上均为 Cherny 的自述数据，引文未说明“由 Claude 编写”的统计口径，也没有独立验证或方法论披露，Simon Willison 的摘录同样只呈现了这段引文。

rss · Simon Willison · 12月23日 10:29

**「背景：从低个位数到接近全部」** Claude Code 是 Anthropic 的智能体编程工具，2025 年 2 月上线；按照 Cherny 自己的回顾，它刚推出时 Claude 只贡献了 Anthropic 合并代码的低个位数百分比，此后这一比例在约 22 个月里被推到接近 100%。这类比例属于 Anthropic 内部自报数据，没有公开的统计口径或独立审计；Fortune 在 2026 年 1 月就报道过 Cherny 与 OpenAI 的 Roon 声称 AI 已写出“100% 的代码”，可见该说法已反复出现，但始终缺少可核查的方法说明。

**「对开发者的含义」** 对使用 Claude Code 的团队而言，这提供了一个厂商内部采用率的参考点，但由于统计方式和审核环节未公开——例如生成后经人工修改的代码如何计入、测试与重构是否包含在内——它不能被直接当作可比的团队生产力基准；若要据此评估自身采用程度，需要先明确自己的度量口径。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://fortune.com/2026/01/29/100-percent-of-code-at-anthropic-and-openai-is-now-ai-written-boris-cherny-roon/">Top engineers at Anthropic, OpenAI say AI now writes 100% of ...</a></li>

</ul>
</details>

**标签**: `#AI coding agents`, `#Claude Code`, `#software engineering productivity`, `#AI-generated code`, `#developer tooling`

---

<a id="item-tech-news-7"></a>
### [Quanta 报道某旗舰假说被证伪，具体细节尚未披露](https://www.quantamagazine.org/disproof-of-a-flagship-hypothesis-leaves-computer-scientists-reeling-20261221/) ⭐️ 7.0/10

Quanta Magazine 于 2026 年 12 月发布标题为《Disproof of a Flagship Hypothesis Leaves Computer Scientists Reeling》的文章，称理论计算机科学中一个被称作“旗舰假说”的命题已被证伪。但当前提供的条目只有标题、发布时间和指向 Lobste.rs 评论页的链接，正文内容缺失，因此被证伪的假说名称、证明作者、论文或预印本出处、证明方法与形式化验证状态均无从确认。报道也未说明该结果是否经过同行评审，故目前只能视为一则媒体标题层面的说法，而非可核实的研究结论，其理论影响与对相关领域的实际后果尚无法评估。

rss · Lobsters · 12月23日 05:52

**「背景：ETH 是什么」** ETH（Exponential Time Hypothesis，指数时间假设）是计算复杂性理论中用来刻画困难问题可解性的核心假设之一，许多算法下界和问题难度结论都建立在它之上。Quanta 的报道将其称为“永久性推翻”，并称这一新发现动摇了该假设的基础；这意味着相关结论的前提需要重新检验。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.quantamagazine.org/disproof-of-a-flagship-hypothesis-leaves-computer-scientists-reeling-20261221/">Disproof of a Flagship Hypothesis Leaves ... | Quanta Magazine</a></li>

</ul>
</details>

**标签**: `#theoretical computer science`, `#research results`, `#computer science`, `#academic research`

---

<a id="item-tech-news-8"></a>
### [Cloudflare 推出 TEPD 多模态推理拆分架构](https://blog.cloudflare.com/tepd-disaggregation/) ⭐️ 7.0/10

Cloudflare 在 Workers AI 上为其开放权重多模态大模型引入 tokenize-encode-prefill-decode（TEPD）拆分架构，把 tokenization 和视觉编码从 prefill/decode 中独立出来，使各阶段可按 CPU 与 GPU 资源分别扩缩容。该架构已在 DeepSeek-V4.1-Flash-1214 上实现并完成基准测试；Cloudflare 称生产环境中 p95 首 token 延迟降低 51.9%，每秒处理的提示 token 数提高 24.2%，tokenizer 服务全部运行在 CPU 上，仅用四个单 GPU 编码器副本支撑整个生产部署。Cloudflare 表示将把该架构应用到其服务上的所有模型，但目前给出的生产数据仅针对这一 DeepSeek 部署。

rss · Cloudflare Blog · 12月23日 20:11

**「背景」** 此前 Workers AI 采用 prefill-decode（PD）拆分，将计算密集的 prefill 与内存密集的 decode 分开扩缩容，以匹配实时流量。TEPD 在此基础上再把 CPU 上的 tokenization 与 GPU 上的视觉编码拆成独立服务，避免大请求排队、编码器占用 KV cache 显存，以及编码器故障波及整个 prefill pod。

**「影响」** 对使用 Workers AI 多模态模型的调用方而言，Cloudflare 报告的首 token 延迟和提示吞吐收益目前来自 DeepSeek-V4.1-Flash-1214 的生产部署，其他模型尚待推广验证。对自建推理栈的团队，文章给出的具体做法是不只拆 prefill/decode：tokenization 的 CPU 瓶颈、视觉编码器的 GPU 显存占用和故障隔离都需要独立扩缩容，并配合图像元数据、图像嵌入和 KV cache 复用。

**标签**: `#LLM inference`, `#disaggregation`, `#serverless AI`, `#multimodal LLMs`, `#performance optimization`

---

<a id="item-tech-news-9"></a>
### [Claude 5.6 结构化 JSON 输出不再保证，失败仍计费](https://www.notebookcheck.net/Anthropic-announced-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html) ⭐️ 7.0/10

Notebookcheck 报道称，Anthropic 更新后的结构化输出文档显示，版本号高于 Claude 5.5 的模型（包括 Claude 5.6）可能无法按指定 JSON 模式输出，失败响应仍会照常计费；Claude 5.5 等模型不受影响。Claude 5.6 模式匹配失败时，直连 API 仍返回 HTTP 200，并通过 schema\_enforcement\_failed 标记失败，官方 SDK 不会自动重试。部分未返回给用户的输出 token 也会计费，Anthropic 建议将 max\_tokens 设为预期输出 token 数（含思考 token）的约两倍，以降低输出被截断的风险。

telegram · zaihuapd · 12月23日 06:15

**「背景」** 结构化输出是一种 API 能力：调用方提供 JSON Schema，要求模型按该模式返回可解析的数据；Claude 5.5 等较早模型仍沿用这一保证。Horizon 12 月 22 日摘要曾报道，Anthropic 发布 Claude Opus 5.6 和 Sonnet 5.6，定价与前代相同，并向订阅用户提供两倍使用额度。

**「影响」** 对使用 Claude 5.6 的开发者而言，HTTP 200 不再足以证明输出符合指定模式，调用方需要检查 schema\_enforcement\_failed 并自行实现重试，同时为失败响应和未返回的输出 token 预留费用；Anthropic 还建议把 max\_tokens 设到预期输出（含思考 token）约两倍以减少截断。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html">Anthropic announces Claude 5 . 6 kills guaranteed JSON outputs and...</a></li>
<li><a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6">2026-12-22 — Anthropic releases Claude Opus 5.6 and Sonnet 5.6 under tighter guardrails</a></li>

</ul>
</details>

**标签**: `#Anthropic`, `#Claude API`, `#structured outputs`, `#JSON schema`, `#API billing`

---

<a id="item-tech-news-10"></a>
### [中国发布汽车强制性国标：关键功能须保留实体操纵件](https://mp.weixin.qq.com/s/cPX_HswsICoI9qaVDc4TRQ) ⭐️ 7.0/10

市场监管总局批准发布一项汽车强制性国家标准，要求 M、N 类汽车的转向灯、危险警告信号灯、喇叭、挡位、刮水器、除霜除雾、后雾灯、车载事故紧急呼叫系统（AECS）及电动汽车驱动系统电源切断等关键功能必须保留实体操纵件。该标准将于 2027 年 7 月 1 日起实施，其制定背景包括车载大屏卡顿、黑屏等失效风险。标准还要求故障和警报信息始终位于显示首层，并新增动力电池荷电状态、自动紧急制动关闭及故障等统一标志。

telegram · zaihuapd · 12月23日 10:35

**「背景」** 这一标准的背景是座舱功能近年大量向中控大屏集中：转向灯、挡位、刮水器、喇叭等原本由独立拨杆或按键完成的操作，被整合进触控界面，而一旦屏幕卡顿或黑屏，这些操作就可能失去入口。此次发布的是强制性国家标准而非推荐性标准，适用于 M、N 类汽车，并将实施日期定在 2027 年 7 月 1 日。

**「影响」** 从 2027 年 7 月 1 日起，相关车企需要为这些关键功能提供实体操纵件，不能只依赖车载屏幕，同时还要调整故障和警报信息的显示层级，并采用新增的统一标志。

**标签**: `#automotive`, `#regulation`, `#human-machine-interface`, `#safety`, `#embedded-systems`

---

<a id="item-tech-news-11"></a>
### [智谱 GLM-5.4 在 Hugging Face 开源，采用 Loop Transformer 架构](http://z.ai/) ⭐️ 7.0/10

据 Telegram 频道「智华盘点」消息，截至 12 月 23 日，智谱（Z.ai）已在 Hugging Face 上线 GLM-5.4，这是其首个基于 Loop Transformer 架构的旗舰模型。官方称其智能水平可对标 2 万亿至 3 万亿参数模型，但该说法目前仅为厂商声明，尚无公开基准测试或第三方评测佐证。部署方面，本地推理支持 SGLang、vLLM、TokenSpeed 和 Transformers，也可直接调用 Z.ai 平台 API；Hugging Face Jobs 则支持微调、批量推理、跑基准测试以及生成 4-bit 量化版本。官方将其定位为「泛化编程」的起点，即以代码为底座覆盖更广泛的任务。

telegram · zaihuapd · 12月23日 14:53

**「背景：Loop Transformer 与 750B 底座」** Loop Transformer 的核心思路是让模型的中间层重复执行多轮计算：在不直接增加参数量的情况下，用更多计算换取更高的有效深度。外部报道显示，智谱是在已有的 GLM-5 基础上继续训练，让中间 28 层循环执行两遍，从而形成 750B 规模的循环架构，以避免从头预训练超大模型；这也解释了官方为何用“对标 2–3 万亿参数模型”来描述 GLM-5.4，不过这一对标目前仍是厂商说法。

**「对使用者的影响」** 对需要私有化部署的团队而言，GLM-5.4 同时覆盖 SGLang、vLLM、TokenSpeed 与 Transformers 四条推理路径，并在 Hugging Face Jobs 上提供微调与 4-bit 量化流程，迁移与试跑成本较低。但由于「对标 2–3 万亿参数模型」缺乏可核验的基准数据，在把现有大模型替换为 GLM-5.4 之前，仍应在自身任务上独立评测。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.starhot.space/items/ut12axkcv1cy63u9rm5ot2krg">Zhipu AI releases GLM - 5 . 4 , the first to adopt the Loop Transformer ...</a></li>
<li><a href="https://yage.ai/share/loop-transformer-glm54-inkling2mini-en-20261125.html">Two Labs Built Looping Into LLM Foundations Within 72 Hours...</a></li>

</ul>
</details>

**标签**: `#LLM`, `#open-source AI`, `#Zhipu GLM`, `#Loop Transformer`, `#model deployment`

---

<a id="item-tech-news-12"></a>
### [苹果修复证书验证漏洞，影响 27.3.1 前 iOS/macOS](https://support.apple.com/en-mide/150287) ⭐️ 7.0/10

苹果于 12 月 21 日发布多个设备系列的系统更新，修复证书验证漏洞 CVE-2026-114015；处于特权网络位置的攻击者可能借此截获网络流量，苹果称已通过改进证书验证机制予以修复。该漏洞影响 27.3.1 之前的 iOS 和 macOS。次日，有 GitHub 用户向 mitmproxy 提交 \#8731 号拉取请求，拟加入对该漏洞的支持；该帖还称已出现工具化利用尝试，但这一说法来自二手转述，未获独立确认。

telegram · zaihuapd · 12月23日 15:58

**「背景：证书验证环节」** 证书验证是 iOS 与 macOS 在建立 HTTPS 等加密连接前，确认服务器身份是否可信的关键环节；一旦该环节被绕过，处于特权网络位置（例如同一 Wi-Fi 或上游链路）的攻击者就能冒充目标服务器，读取或篡改本应加密的流量。此次涉及的 CVE-2026-114015 属于这一类问题，苹果称已通过改进证书验证机制修复，但现有信息来自一条二手转述的社交平台帖子，未提供触发条件或技术细节。mitmproxy 是一款用于调试和观察网络请求的开源中间人代理，有开发者在更新次日提交 \#8731 号拉取请求，希望加入对该漏洞的支持。

**「实际影响」** 对仍停留在 27.3.1 之前 iOS/macOS 版本的用户来说，实际风险是处于同一网络（例如公共 Wi-Fi）中、拥有特权网络位置的攻击者可以借这个证书验证缺陷实施中间人攻击并截获流量；在无法立即升级时，应避免在这类网络上处理敏感数据。mitmproxy 的 \#8731 拉取请求显示，相关代理工具正试图适配该漏洞，而苹果目前说明的唯一缓解方式是升级到已改进证书验证机制的最新版本。

<details><summary>参考链接</summary>
<ul>
<li>苹果用户需要注意CVE-2026-114015 - 搞七捻三 - LINUX DO</li>

</ul>
</details>

**标签**: `#Apple`, `#iOS/macOS security`, `#CVE-2026-114015`, `#MitM`, `#mitmproxy`

---

<a id="item-tech-news-13"></a>
### [Nature 称大模型虚构引文会扭曲科学记录](https://news.google.com/rss/articles/CBMiX0FVX3lxTE5UQWNEcVJDVmstcm9WaXpvNGp0dUdBNmtxQjlEdzhMR3JLZ3RlbklPQ25OYU9rZTNrQlBlZHZoMmp5ZC1tdkZoTjEzRXdJVVFYajk3ZWsyVVRjYmUzSDFR?oc=5) ⭐️ 7.0/10

Nature 发布的内容称，大语言模型的使用会通过虚构引文扭曲科学记录，受影响的是依赖文献的科研与出版环节。该条目目前只提供标题和链接，未给出具体案例、统计数字、涉及学科或已采取的措施，因此影响范围仍不清楚。

google\_news · Nature · 12月23日 17:39

**「背景：引用为何容易被编造」** 在科学文献中，引用是读者、审稿人和编辑用以追溯并核验论点来源的凭据，通常带有作者、期刊名、年份、卷页与 DOI 等可查证要素。大语言模型按统计规律生成“看起来像”文献条目的文本，引用格式、标题大小写、作者列表和期刊缩写都是它容易模仿的部分，因此可能产出格式规范、但实际并不存在的条目。Google News 聚合的相关报道提到，在一项实验中，某模型给出的 52 条引用里只有 2 条真实存在。

**「影响」** 对作者、审稿人和期刊而言，引用核验正从形式检查变成必须前置的完整性控制：Nature 对 550 万篇论文的分析发现，LLM 普及后 AI 幻觉引用急升，且不成比例地集中在小型团队和经验较少的作者；另一项预印本估算 2025 年至少有 146,932 条不存在的引用。由于这些错误会进入正式科学记录，投稿和审稿流程需要要求逐条核对参考文献，而不能假定作者已用工具核实。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://news.google.com/stories/CAAqNggKIjBDQklTSGpvSmMzUnZjbmt0TXpZd1NoRUtEd2poOXVUVEVoSDRjbHN3VTZuaTBDZ0FQAQ?hl=en-US&amp;gl=US&amp;ceid=US:en">Google News - News about AI • citations - Overview</a></li>
<li><a href="https://vibegraveyard.ai/story/hallucinated-citations-scientific-literature-ghostcite/">AI-made citations are polluting published research by...</a></li>
<li><a href="https://www.nature.com/articles/s41586-026-11457-9">Large language model use distorts the scientific record with ...</a></li>
<li><a href="https://arxiv.org/abs/2605.07723">[2605.07723] LLM hallucinations in the wild: Large-scale ...</a></li>

</ul>
</details>

**标签**: `#LLM hallucination`, `#scientific publishing`, `#AI reliability`, `#research integrity`, `#citations`

---

<a id="item-tech-news-14"></a>
### [Show HN：追踪 HN 对 AI 实验室与模型的情感](https://www.adriankrebs.ch/hn-lab-sentiment/) ⭐️ 6.0/10

开发者发布了 Show HN 项目“HN Lab Sentiment”，用图表按时间追踪 Hacker News 对各家 AI 实验室及其模型的情感倾向；该帖获得 324 分和 158 条评论。项目目前可见的信息没有说明评论采样、情感分类或验证方法，因此它更像一个社区情绪仪表盘，而非严格研究。讨论主要集中在 OpenAI 与 Anthropic 的观感差异、按时间段筛选数据，以及模型拒绝执行任务的基准缺失。

hackernews · hubraumhugo · 12月23日 17:46 · [社区讨论](https://news.ycombinator.com/item?id=51026332)

**「背景」** 这个项目把 Hacker News 评论按 AI 实验室和具体模型分开聚合；页面说明，模型评价与实验室评价是两套指标，因此多数模型得分为正，而多数实验室为负。其情绪分数由 Jev 对评论打分生成，展示内容还包括时间趋势和讨论量。

**「影响」** 对想用这张图比较实验室口碑的读者来说，当前版本更适合作为发现讨论线索的入口；在引用具体差异前，应先确认其评论采样范围、时间过滤和情感判定方式，否则很难判断 OpenAI 与 Anthropic 等曲线差距是否真实。

**「社区讨论」** 评论者对图中 OpenAI 长期不如 Anthropic 的观感感到意外，有人认为 OpenAI 更像普通企业、反而更诚实，也有人希望少一些两家公司互贬、多讨论可替代的开源模型。另有评论质疑各模型提及量自 2023 年以来下降是否符合直觉，建议按时间段筛选，并追问是否存在衡量模型拒绝执行任务的基准。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.adriankrebs.ch/hn-lab-sentiment/">Hacker News sentiment towards AI labs</a></li>
<li><a href="https://www.adriankrebs.ch/hn-ai-sentiment/">HN sentiment and discussion volume for AI models and labs</a></li>

</ul>
</details>

**标签**: `#sentiment-analysis`, `#AI-labs`, `#data-visualization`, `#community-analysis`, `#show-hn`

---

<a id="item-tech-news-15"></a>
### [SkyMall 的 IPv4 地址后来去了哪里](https://quin.fyi/posts/skymall.html) ⭐️ 6.0/10

这篇文章追溯 SkyMall 的 IPv4 地址在 SkyMall 消失后去了哪里，借此说明早期分配的地址块可以比最初持有它们的公司存活得更久。文章把这类地址块放在破产资产的角度来看，指出 IP 地址的归属并不总是与当前仍在运营的公司名称一致。

hackernews · Lobsters · 12月23日 17:58 · [社区讨论](https://news.ycombinator.com/item?id=51026488)

**「背景：IPv4 地址为何能成为破产财产」** IPv4 地址按块分配给具体组织，分配完成后注册记录中的持有者通常不会自动变更，因此公司注销后其名下的地址块仍可能留在区域互联网注册机构的数据库中。由于 IPv4 地址空间有限且可分配资源早已耗尽，这些存量地址块成了有价的、可转让的资产，市场上也出现了专门撮合 IPv4 地址交易的经纪机构。当一个持有地址块的公司进入破产程序时，地址块便和域名、商标一样成为待处置的财产。

**「影响」** 对网络运维人员和破产清算人员来说，查 IP 地址归属不能只看当前公司名；早期 IPv4 块可能仍登记在已不存在或已重整的实体名下，需要沿分配记录和破产处置记录追溯。

**「社区讨论」** 评论者 Scoundreller 补充了加拿大零售商 Dylex 的类似案例：该公司 2001 年破产清算多年后，相关程序在 2019 年前后又被重新启动，以出售仍登记在其名下的约 6.5 万个地址，据称 Equinix 以约 100 万加元购得，用于增加对债权人的分配。ivan888 则指出，这类资产常由非网络专业实体持有，而今天的企业更可能通过云服务商来处理地址获取和管理，不再直接面对这一过程。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.linkedin.com/company/ipv4mall">IPv 4 Mall | LinkedIn</a></li>

</ul>
</details>

**标签**: `#IPv4`, `#internet infrastructure`, `#IP address allocation`, `#bankruptcy`, `#networking history`

---

<a id="item-tech-news-16"></a>
### [特斯拉向私人买家交付首辆无方向盘 Cybercab](https://www.theverge.com/transportation/1062349/tesla-first-autonomous-cybercab-private-delivery-austin-mkbhd-bet) ⭐️ 6.0/10

特斯拉称，一辆无方向盘的完全无人驾驶 Cybercab 已从工厂自行驶至得克萨斯州奥斯汀私人买家 Matt Holm 的住所，公司将其称为首辆交付给个人买家的全无人驾驶汽车。报道指出，这也是第二辆自主完成交付的车辆；特斯拉曾承诺这类交付早已成为常态。此次交付还关联特斯拉与 YouTuber Marques “MKBHD” Brownlee 的赌约：若特斯拉在 2027 年前以低于 3 万美元向私人车主交付 Cybercab，Brownlee 将剃头。报道未披露成交价格、技术配置、安全记录或监管许可，且无独立验证。

rss · The Verge · 12月23日 21:09

**「背景：从“常见做法”承诺到一场赌约」** 这辆车从工厂自行驶抵车主家的过程，同时牵涉特斯拉早先的公开说法和一场外部赌约。特斯拉曾宣称，车辆从工厂自动驾驶交付到车主手中会成为常规做法，但按 The Verge 的说法，Cybercab 目前仅是第二款实现自行交付的车型。YouTuber 马奎斯·布朗利（MKBHD）此前设赌：若特斯拉能在 2027 年前以低于 3 万美元的价格把 Cybercab 交付给私人车主，他就剃光头；此次交付正是在这一时限前完成。

**标签**: `#autonomous driving`, `#Tesla`, `#Cybercab`, `#driverless vehicles`, `#tech industry`

---

<a id="item-tech-news-17"></a>
### [Anthropic 发布 Opus 5.6 与 Sonnet 5.6，同时限制数学等敏感领域协助](https://www.theverge.com/ai-artificial-intelligence/1061986/claude-is-refusing-to-do-a-ton-of-math-now) ⭐️ 6.0/10

据 The Verge 报道，Anthropic 于本周一同时发布 Claude Opus 5.6 和 Claude Sonnet 5.6，并配套实施了一套限制性防护措施。公司称这两款是迄今公开发布的最强模型，但已禁止 Claude 协助预训练新的 AI 模型，并在生物学和数学等被视为有风险的领域采用其自述为“保守”的防护策略。Anthropic 给出的理由是，数学是现代密码学的基础，它担心模型可能被用来破解维系互联网安全的加密。报道正文为被截断的片段，其中仅留下一句未完整的引述（大意称这让 Opus 5.6 在某些用途上变得无用），因此具体的限制范围、触发条件和基准表现目前无法从现有材料确认。

rss · The Verge · 12月23日 15:13

**「背景」** 12 月 22 日的日报曾报道 Anthropic 发布 Claude Opus 5.6 与 Sonnet 5.6，价格与前代持平，订户获得 2 倍用量上限和假期免费重置，并提到此次发布同时伴随着一项保障措施公告（tool-1-1）。更早的 12 月 19 日日报则记录，Anthropic 称将从下一代 Opus 模型开始阻止涉及预训练数据、分词器、模型架构、优化器和扩展规律的研究，届时应用会向用户显示该限制并自动回退到较早的模型，API 开发者可自行选择加入（tool-1-2）。现在这批限制随 Opus 5.6 和 Sonnet 5.6 一同生效，并延伸到生物学、数学等被视为高风险的领域。

**「实际影响」** Anthropic 在 Opus 5.6 和 Sonnet 5.6 上设置分类器，会把部分数学、生物学和预训练相关查询转交给 Opus 5.5 处理，因此用户即使选择 5.6，也可能拿到旧模型的回答。依赖 5.6 处理这类任务的团队需要准备回退方案并确认实际响应的模型，否则可能在不知情时得到能力不同的输出。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6">2026-12-22 — Anthropic releases Claude Opus 5.6 and Sonnet 5.6 under tighter guardrails</a></li>
<li><a href="https://www.anthropic.com/news/expanding-safeguards-ai-research">2026-12-19 — Anthropic Reportedly to Block Pretraining Research on Next-Gen Claude Opus</a></li>
<li>Introducing Claude Opus 5.6 and Claude Sonnet 5.6 \ Anthropic</li>
<li>Anthropic&#x27;s new Claude models restrict math queries over encryption concerns</li>

</ul>
</details>

**标签**: `#Anthropic`, `#Claude`, `#AI safety`, `#model release`, `#AI policy`

---
{% endraw %}
