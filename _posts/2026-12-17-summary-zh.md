---
layout: post
title: "ziancube news daily · 2026-12-17 (ZH)"
date: 2026-12-17
lang: zh
---

{% raw %}
> 从 115 条内容中筛选出 18 条重要资讯。

---

**科技新闻**
1. [Linux 内核 v4.20 起曝本地提权漏洞，尚无修复版本](#item-tech-news-1) ⭐️ 8.0/10
2. [Google 发布网络安全模型 Gemini Titanium](#item-tech-news-2) ⭐️ 8.0/10
3. [Oracle 修复 Oracle24Shell 预认证远程命令执行漏洞](#item-tech-news-3) ⭐️ 8.0/10
4. [中国团队在高压富氢化合物中实现 270K 以上超导](#item-tech-news-4) ⭐️ 8.0/10
5. [llama.cpp v1.2.0 发布：新增服务模式与多款模型支持](#item-tech-news-5) ⭐️ 7.0/10
6. [llama.cpp 服务器 b13372 加入持久化磁盘提示缓存](#item-tech-news-6) ⭐️ 7.0/10
7. [iOS 相机权限绕过漏洞：点“不允许”后应用仍可访问相机](#item-tech-news-7) ⭐️ 7.0/10
8. [Anna&\#x27;s Archive 据报停止服务，社区关注镜像与保存](#item-tech-news-8) ⭐️ 7.0/10
9. [fast.ai 文章讨论 AI 与问题发现，引发争议](#item-tech-news-9) ⭐️ 7.0/10
10. [加拿大通过 Bill C-22，VPN 商 Windscribe 宣布退出](#item-tech-news-10) ⭐️ 7.0/10
11. [PHP 预告严重安全更新，受影响版本未说明](#item-tech-news-11) ⭐️ 7.0/10
12. [Google 发布 Gemini Live 1 与 Gemini Live Duplex 1](#item-tech-news-12) ⭐️ 7.0/10
13. [Alpöge–Anon–Claude 41 条定理出现后续合集](#item-tech-news-13) ⭐️ 7.0/10
14. [Opensky：OpenAI Skydive 的开源本地推理替代方案](#item-tech-news-14) ⭐️ 7.0/10
15. [Redis 确认开发系统入侵：26 个客户数据库备份被窃](#item-tech-news-15) ⭐️ 7.0/10
16. [Cloudflare Workers 推出 OIDC 凭证绑定，令牌不进 Worker 代码](#item-tech-news-16) ⭐️ 7.0/10
17. [苹果与美光达成 85 亿美元协议，2028 年起在美生产调制解调器内存](#item-tech-news-17) ⭐️ 7.0/10
18. [美国四州起诉多家中美 AI 公司，寻求强制独立安全监管](#item-tech-news-18) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Linux 内核 v4.20 起曝本地提权漏洞，尚无修复版本](https://seclists.org/oss-sec/2026/q4/1214) ⭐️ 8.0/10

安全邮件列表帖子报告称，Linux 内核从 v4.20 起存在本地提权漏洞，相关讨论称已有可开箱运行的 PoC，但尚无包含修复的内核版本发布。帖子未给出 CVE 编号、受影响的具体子系统或利用路径，实际影响范围仍需厂商确认。讨论还称 Android 通常未启用 kTLS，BSD 系统的情况更复杂，因此这些平台是否受影响尚不明确。

hackernews · MarcScott · 12月17日 00:04 · [社区讨论](https://news.ycombinator.com/item?id=50928210)

**「背景」** 该漏洞被追踪为 CVE-2026-145930，代号 “Dirty Wrap”，据 oss-security 邮件列表披露，问题出在 kTLS，即内核中替程序处理 TLS 加密的那部分代码。其攻击路径是：任何非特权用户都能覆盖自己仅有读取权限的任意文件的页缓存，从而提权至 root；据 The Hacker News 报道，研究者还在特定条件下利用它从 Docker 容器逃逸到宿主机。kTLS 此前已在 2026 年 9 月的一份内核漏洞排查清单中与 ebtables SNAT、AF\_ALG 并列出现，被建议纳入资产盘点范围（该清单涉及的是另外几个 CVE）。

**「本地提权后果」** 按报告，v4.20 以来的内核均受影响；在这些系统上，任何可登录的普通本地用户都可能利用 kTLS 缺陷覆盖自己仅有读权限的文件页缓存并取得 root，公开 PoC 已可用。应优先升级到发行版提供的修复内核，并在完成升级前限制不受信任的本地账户和交互式访问。

**「社区讨论」** 评论者认为多数此类漏洞经由网络栈触发，并质疑为何 TLS 模块能获得修改只读页缓存写权限的能力；也有评论强调 PoC 开箱即用且尚无内核修复版本，并称 Android 通常不启用 kTLS。另有观点认为，拥有普通用户账户本身应被视为一种需要信任的权限。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://seclists.org/oss-sec/2026/q4/1214">oss - sec : CVE- 2026 -145930 &quot;Dirty Wrap&quot;: Linux privilege escalation ...</a></li>
<li><a href="https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html">New Linux &#x27;Dirty Wrap&#x27; Exploit Lets Unprivileged Users Gain Root...</a></li>
<li><a href="https://cyberexperts.com/2026-09-21-linux-kernel-kev/">Linux Kernel KEV Trio: kTLS , ebtables, AF_ALG... - CyberExperts.com</a></li>
<li><a href="https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html">New Linux &#x27;Dirty Wrap&#x27; Exploit Lets Unprivileged Users Gain Root...</a></li>
<li><a href="https://seclists.org/oss-sec/2026/q4/1214">oss-sec: CVE - 2026 -145930 &quot;Dirty Wrap&quot;: Linux privilege escalation ...</a></li>

</ul>
</details>

**标签**: `#linux-kernel`, `#privilege-escalation`, `#vulnerability`, `#exploit`, `#security`

---

<a id="item-tech-news-2"></a>
### [Google 发布网络安全模型 Gemini Titanium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) ⭐️ 8.0/10

Google 宣布推出前沿网络安全模型 Gemini Titanium，称其在网络防御任务上具备业界领先性能。该模型不面向公众发布，而是通过 Fairwind Program 新增的 Fairwind Beacon 层级，仅向经过额外审查的获批合作伙伴开放。Google 表示，Titanium 已在部分内部团队部署，并正与 Wiz、Mandiant 及 Google 安全运营团队开展测试；在早期测试中，五组安全研究人员于 48 小时内使用该模型发现并报告了 100 多个零日漏洞，相关发现正按负责任披露流程处理。上述性能与漏洞发现均为 Google 的厂商说法，目前未提供独立验证或具体技术细节。

telegram · Google AI Blog · 12月17日 01:38

**「背景」** Google 早在 2026 年 9 月就推出了 Fairwind Program，这是一个面向政府和受信任伙伴的限量访问计划，把专用的 Gemini 网络模型交给关键基础设施运营方、医疗机构等防守方使用（tool-2-2、tool-2-1）。Gemini Titanium 正是通过该计划新增的 Fairwind Beacon 层级开放：按 Google 的说法，这一层级需要额外审查，并配套公司最强的安全管控（tool-2-3）。因此 Titanium 的看点不只是模型本身，还在于 Google 在既有受限分发框架内又加了一道准入门槛。

**「影响」** 按现有信息，该模型只通过 Fairwind Beacon 层级向获批合作伙伴开放，Google 未说明更广泛开放的申请途径或时间表，因此多数企业安全团队短期内无法直接使用；已获批的合作伙伴则需应对更集中的零日漏洞验证、修补与披露协调工作。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://deepmind.google/fairwind-program/">The Fairwind Program: Gemini Cyber Models for Defenders ...</a></li>
<li><a href="https://blog.google/innovation-and-ai/technology/safety-security/fairwind-program/">Google’s Fairwind Program: Cyber defense tools for trusted ...</a></li>
<li><a href="https://x.com/Google/status/2133231118652473750">Google on X: &quot;Introducing Gemini Titanium, our frontier ...</a></li>

</ul>
</details>

**标签**: `#cybersecurity`, `#Google Gemini`, `#AI models`, `#vulnerability discovery`, `#responsible disclosure`

---

<a id="item-tech-news-3"></a>
### [Oracle 修复 Oracle24Shell 预认证远程命令执行漏洞](https://thehackernews.com/2026/12/24-year-old-oracle24shell-database-flaw.html) ⭐️ 8.0/10

Oracle 在 12 月关键补丁更新中修复了数据库漏洞 CVE-2026-127507（代号 Oracle24Shell），该漏洞位于 Oracle XML DB，CVSS 评分为 9.8，允许未登录攻击者通过网络在数据库服务器上执行系统命令。其成因是解析 HTTP 认证头时发生整数下溢，导致越界写；除常规 Web 接口外，还可经默认 1521 端口监听器触发，且不会留下常规登录失败审计记录。受影响版本包括 19.3 至 19.32、21.3 至 21.24 和 23.4.0 至 23.26.3（含 Free 版）；安全团队指出，19c 需升至 19.33，23ai 需升至 23.26.4 及以上，21c 需安装 12 月补丁。目前尚无明确在野利用得到确认，但已有技术分析和第三方利用代码流出，且 9.2、10.2 等已停止支持版本存在同源底层缺陷、官方不再提供常规补丁。

telegram · zaihuapd · 12月16日 16:25

**「背景」** Oracle XML DB 是 Oracle Database 内置的 XML 存储与 HTTP/HTTPS 访问组件，相关服务可经数据库监听器对网络暴露；本次缺陷位于其 HTTP 认证头解析路径，因而在通过账号认证之前就可能被触发。相同底层缺陷还存在于 9.2、10.2 等已停止支持的旧版本，这也是该问题被认为潜伏多年的原因。

**「实际影响与处置」** 对外暴露 1521 监听端口且启用了 Oracle XML DB 的实例风险最高，攻击者无需凭据即可触发越界写，且不会在常规登录失败审计中留下记录。第三方漏洞库已汇总 5 份公开利用代码，其中一份针对 Oracle Database Free 23.26.3（x86-64 Linux）的 PoC 直接利用了 qmhParseAuth 中的 16 位长度下溢，说明复现门槛已明显降低。管理员应将 19c 升至 19.33、23ai 升至 23.26.4 以上，21c 安装 12 月补丁，同时限制 1521 端口的可访问来源；已停止支持的 9.2、10.2 等版本无常规补丁，只能通过升级或网络隔离降低暴露面。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.tenable.com/cve/CVE-2026-127507">CVE - 2026 - 127507 | Tenable</a></li>
<li><a href="https://www.tenable.com/cve/CVE-2026-127507">CVE - 2026 - 127507 | Tenable</a></li>
<li><a href="https://github.com/dinosn/CVE-2026-127507">GitHub - dinosn/ CVE - 2026 - 127507 : CVE - 2026 - 127507 Oracle 24 Shell ...</a></li>
<li><a href="https://sploitus.com/cve/CVE-2026-127507">5 known exploits for CVE - 2026 - 127507</a></li>

</ul>
</details>

**标签**: `#Oracle`, `#database security`, `#remote code execution`, `#CVE-2026-127507`, `#patching`

---

<a id="item-tech-news-4"></a>
### [中国团队在高压富氢化合物中实现 270K 以上超导](https://www.xinhuanet.com/20261217/2eee38d54bd64f7abce21375099ad03b/c.html?hl=zh-CN) ⭐️ 8.0/10

吉林大学物理学院刘广韬团队与黄晓丽团队分别在高压富氢化合物中独立观测到 270K 及以上超导转变，刷新此前纪录，两篇论文同期发表于《自然》。刘广韬团队基于马琰铭院士的设计思路和刘寒雨教授的理论预测，制备出笼型富氢化合物 LaSc₂H₂₄，并在十余组样品中重复观测到该转变；黄晓丽团队则在立方结构 La-Sc-H 体系中证实 270K 及以上超导。黄晓丽团队还通过氢氘同位素替换使转变温度降低约 72K，验证了氢原子振动的关键作用；目前这些结果均在高压条件下获得。

telegram · zaihuapd · 12月17日 00:46

**「背景：氢基超导与高压条件」** 超导转变温度是材料进入零电阻和完全抗磁状态的临界温度。高压氢基超导材料的设计思路，是利用氢原子较轻、振动频率较高的特点来增强电子-声子耦合，从而提升超导转变温度；这类材料通常需要高压条件才能形成并保持稳定。

**「应用仍受高压限制」** 对后续研究而言，这些结果的实际约束在于压力：LaSc₂H₂₄ 的超导转变是在 195–268 GPa 的极端静水压下测得的，样品只能存在于金刚石压砧等高压装置中的微米级体积内，因此短期内无法直接转化为器件、电网或磁体应用。可复现的下一步工作是寻找在更低压力甚至常压下保持高转变温度的材料，或在同等压力下进一步验证该体系的磁性与比热等体效应证据。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.nature.com/articles/s41586-026-11438-y">Evidence for superconductivity above 270 K in pressurized ...</a></li>
<li><a href="https://timesofinnovation.com/articles/superconductivity-crosses-270-k-in-pressurized-lanthanum-scandium-hydride">LaSc₂H₂₄ Superconducts Above 270 K Under Extreme Pressure</a></li>

</ul>
</details>

**标签**: `#superconductivity`, `#hydrogen-rich compounds`, `#materials science`, `#high-pressure physics`, `#Nature papers`

---

<a id="item-tech-news-5"></a>
### [llama.cpp v1.2.0 发布：新增服务模式与多款模型支持](https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0) ⭐️ 7.0/10

llama.cpp 发布 v1.2.0，为 llama-server 加入服务模式：可通过 --service-sock 指定 .sock 控制端点，并提供 llama service 命令与 /service/\* 路由；还新增 /models/unload?wait=1，使服务模式遵循 --models-max 与 --models-memory-margin。该版本新增 clef-2 决策模型、Cohere Transcribe 2.0 编码器-解码器 ASR 模型、NVIDIA Nemotron 3.5 Decision 8B BF16（经 /v1/systemone 处理选择、布尔与序数问题）以及 Spark 2.5 的 DSpark 草稿支持，并将 Kolibri 更名为 Bienenelfe（仍接受 LLM\_ARCH\_KOLIBRI1）。核心改动集中在 MoE 缓存：小 ubatch 在图内完成缓存查找与填充、解码时复用预填充的大 scratch 空间、引入流水线直读 I/O 与 iOS/macOS 直接 I/O，并让草稿上下文与其目标模型共享计算缓冲区。接口层面新增 llama\_model\_n\_layer\_swa\(\)，llama\_detokenize\(\) 在结果溢出 int32\_t 时改为返回 INT32\_MIN；服务端弃用并忽略 --ui-agent，/embeddings 与 /v1/embeddings 拒绝 RANK pooling，新增 --chat-input-special/--no-chat-input-special，多模态图像解码迁移至 Wuffs，同时把 ggml 升级到 v1.3.0。

github · github-actions\[bot\] · 12月16日 10:52

**「背景」** llama.cpp 是基于 ggml 张量库的 C/C++ 大模型推理运行时，对外提供 \`llama.h\` 的 C API 和 mtmd 多模态接口，并附带 \`llama-server\` 这一兼容 OpenAI 风格请求的本地服务；许多下游语言绑定和桌面、移动端应用直接依赖这些接口，因此发布说明中的 API 增改往往需要调用方同步适配。面向 MoE 模型，llama.cpp 会把专家权重放在内存或磁盘，并依靠专家缓存减少解码时的读取开销，本次发布中的缓存、直接 I/O 与预填充暂存区复用都属于这一机制。

**「升级影响」** 服务端运维需处理几处兼容性变化：--ui-agent 现在被忽略，浏览器工具与 MCP 在任何 llama-server 上均可用，依赖该开关的启动脚本应清理；使用 RANK pooling 调用 /embeddings 或 /v1/embeddings 的客户端会被拒绝，需改用其他池化方式；直接调用 llama\_detokenize\(\) 的代码要按新的 INT32\_MIN 溢出哨兵判断，避免把溢出结果当作正常长度处理。由于同步升级到 ggml v1.3.0，从源码构建的下游项目需要重新编译对齐。

**标签**: `#llama.cpp`, `#LLM inference`, `#open source`, `#release notes`, `#API changes`

---

<a id="item-tech-news-6"></a>
### [llama.cpp 服务器 b13372 加入持久化磁盘提示缓存](https://github.com/ggml-org/llama.cpp/releases/tag/b13372) ⭐️ 7.0/10

llama.cpp 发布 b13372，为其 server 加入持久化磁盘缓存，用于复用提示与状态。实现包含缓存文件校验、按草稿上下文隔离条目、保存成功后才淘汰旧条目、锁定失败时跳过操作，以及目录变化后在未命中时刷新缓存；同时新增 llama\_state\_seq\_compat\_id 用于序列状态兼容性校验。调度器的 has\_better\(\) 现在会比较已知磁盘条目而不再读取文件，只有磁盘条目比当前槽位或内存缓存多出超过 --cache-disk-min-tokens 个 token 时才读取文件。该版本会跳过短提示并限制磁盘缓存中的检查点数量，同时提供 macOS、Linux、Windows、Android 等多平台预编译包。

github · github-actions\[bot\] · 12月16日 12:39

**「背景」** llama.cpp 的 server 一直依赖 slot 在内存中保存已处理过的 prompt/状态（即源码中所说的 RAM states），当相同或相似前缀再次出现时直接复用，跳过重复的 prefill；这些状态随进程结束而消失，重启后只能重新计算。本次 b13372 把复用范围扩展到磁盘，并为此新增 llama\_state\_seq\_compat\_id，用来校验磁盘上的状态文件是否与当前模型和上下文兼容；同时引入 --cache-disk-min-tokens 阈值，只有磁盘条目比 slot 或 RAM 缓存多出足够多的匹配 token 时才真正读取文件，避免为多匹配几个 token 就读入一个很大的状态。

**「影响」** 对反复提交相同或相似长提示的 server 用户，磁盘缓存可在服务器重启后恢复提示状态，减少重复预填充；--cache-disk-min-tokens 用于避免为少量额外匹配 token 读取大型状态文件。若缓存目录无法锁定或文件校验失败，服务器会跳过磁盘缓存操作，因此部署时需确保缓存目录可写且能持久保留。

**标签**: `#llama.cpp`, `#LLM inference`, `#caching`, `#open source`, `#server`

---

<a id="item-tech-news-7"></a>
### [iOS 相机权限绕过漏洞：点“不允许”后应用仍可访问相机](https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/) ⭐️ 7.0/10

一份技术报告披露了编号 CVE-2026-86990 的 iOS 相机权限绕过问题：用户在权限弹窗中点按“不允许”后，应用仍能访问摄像头。评论者 jrmg 引用文章原文指出，Apple 已于 2026 年 10 月 26 日在 iOS/iPadOS 27.2、26.7.2 和 18.7.11，macOS 27.2 和 26.7.2，以及 visionOS 27.2 中修复该漏洞。目前可获得的材料未说明漏洞的具体触发条件、影响的应用范围或利用前提，因此实际风险边界仍需以原报告为准。

hackernews · MrFinch · 12月16日 19:19 · [社区讨论](https://news.ycombinator.com/item?id=50924548)

**「背景：相机权限本应由系统弹窗把关」** iOS 等 Apple 系统一直通过系统级权限弹窗把摄像头访问权交给用户决定，用户点“不允许”后，应用就不应再能调用相机。CVE-2026-86990 正是这道关卡失效的案例：Apple 的漏洞记录称，恶意应用可能在未获用户许可的情况下访问摄像头，影响 iOS、iPadOS、macOS 与 visionOS，修复随后在 2026 年 10 月下旬的更新中下发。

**「升级是唯一的缓解手段」** 受影响用户的实际风险取决于是否已打补丁：评论中引述的修复清单显示，Apple 于 2026 年 10 月 26 日在 iOS/iPadOS 27.2、26.7.2 和 18.7.11，macOS 27.2 与 26.7.2，以及 visionOS 27.2 中修复了该漏洞，因此仍停留在更早版本、且已对某些应用点击过“不允许”的设备需要升级后才能重新依赖权限提示来阻断摄像头访问。第三方漏洞库给出的 CVSS 评分为 5.1、EPSS 低于 1%，且未列入 CISA 的 KEV 目录，说明目前没有证据显示该漏洞被在野利用，升级优先级可按常规安全更新处理，而不必视为紧急事件。

**「社区讨论」** 一位自称曾在 Apple FaceTime 团队工作的评论者（neuralkoi）称，右上角绿点指示器由正在使用相机的进程自身控制，拥有相应权限的进程即便绿点未亮也能访问相机，但他也强调这是当时的情况。另有评论者（hnburnsy）对相机指示器并非硬件驱动表示意外，并援引 Apple 安全博客称目前只有 iPhone 18 和 Duo 通过安全隔区强制执行；jrmg 则认为修复版本信息应当更醒目地放在文章开头。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://vulners.com/cve/CVE-2026-86990">CVE - 2026 - 86990 - vulnerability database | Vulners.com</a></li>
<li><a href="https://zima.valtersit.com/cve/CVE-2026-86990">CVE - 2026 - 86990 | Apple | Valters IT Hub</a></li>
<li><a href="https://app.opencve.io/cve/CVE-2026-86990">CVE-2026-86990 - Vulnerability Details - OpenCVE</a></li>
<li><a href="https://vuldb.com/cve/CVE-2026-86990">CVE-2026-86990 in iOS - vuldb.com</a></li>

</ul>
</details>

**标签**: `#iOS security`, `#camera permissions`, `#CVE-2026-86990`, `#privacy`, `#Apple`

---

<a id="item-tech-news-8"></a>
### [Anna&\#x27;s Archive 据报停止服务，社区关注镜像与保存](https://annas-archive.gl/) ⭐️ 7.0/10

据 Hacker News 讨论，Anna&\#x27;s Archive 似乎已结束服务，但现有材料没有官方公告、关闭原因或独立确认，相关说法仍属未经证实的停止服务迹象。对该站所服务的研究者和普通读者而言，最直接的问题是原有访问入口是否还能使用，以及 Sci-Hub、Z-Library、LibGen 等馆藏副本能否靠镜像和 BitTorrent 做种长期留存。评论中有人称已自建服务器保存并做种部分内容，也有人推荐 Open Slum 作为替代入口。

hackernews · Lobsters · 12月16日 18:58 · [社区讨论](https://news.ycombinator.com/item?id=50924202)

**「背景」** Anna&\#x27;s Archive 并非单一藏书库，而是从聚合 Z-Library 和 Library Genesis 的搜索结果起步的影子图书馆检索入口，后来才扩展到自建馆藏与种子分发。2026 年 12 月 16 日，该站宣布关停，运营者称自己被锁在服务器和大部分捐款之外，外界报道将其描述为一次疑似执法行动的结果。

**「影响」** 对依赖该站获取论文和图书的研究者与普通读者来说，最直接的后果是原有访问渠道中断；后续能否恢复，取决于志愿者手中的备份和种子，以及团队表示将用剩余资金推进的长期保存工作，短期内完整性与可检索性难以保证。由于目前没有公布迁移或接续方案，用户只能转向其他镜像或替代库，而可用范围与覆盖面可能不同。

**「社区讨论」** 评论者大多表达惋惜，并把讨论集中在保存是否可行：有人批评该站的 torrent 分类不足，导致自己不愿做种；另一位评论者称花约 1.1 万欧元购买二手服务器，下载并做种 Sci-Hub、Z-Library 和 LibGen 的部分资料。还有评论者质疑为何没有备份、镜像或联邦化托管，并推荐 Open Slum 作为可用替代。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Anna&#x27;s_Archive">Anna &#x27; s Archive - Wikipedia</a></li>
<li><a href="https://torrentfreak.com/annas-archive-shuts-down-following-apparent-enforcement-action/">Anna &#x27; s Archive Shuts Down Following Apparent... * TorrentFreak</a></li>
<li><a href="https://cyberinsider.com/annas-archive-shuts-down-following-suspected-enforcement-action/">Anna’s Archive shuts down following suspected enforcement ...</a></li>
<li><a href="https://news.lavx.hu/article/anna-s-archive-announces-shutdown-after-enforcement-action-locks-out-servers">Anna&#x27;s Archive announces shutdown after enforcement action ...</a></li>

</ul>
</details>

**标签**: `#digital preservation`, `#shadow libraries`, `#copyright`, `#open access`, `#community discussion`

---

<a id="item-tech-news-9"></a>
### [fast.ai 文章讨论 AI 与问题发现，引发争议](https://www.fast.ai/posts/2026-12-09-problem-finding/) ⭐️ 7.0/10

fast.ai 发表的一篇文章在 Hacker News 上引发讨论，主题是 AI 与数十年来关于有效问题解决和“发现问题”的研究之间的关系。文章没有发布新模型或新评测，而是引用一项设计研究展开讨论；评论中引述的实验设置是学生用 1 小时、从 27 个物体中选择并作画。讨论焦点之一是原文标题：评论者 gavmor 认为“AI 削弱研究”的标题与文章论点相反，文章实际是在说当前 AI 的构建和使用忽视了这些研究。

hackernews · eigenBasis · 12月16日 16:23 · [社区讨论](https://news.ycombinator.com/item?id=50921804)

**「问题发现与问题求解」** 这篇 fast.ai 文章建立在「问题发现」（problem finding）与「问题求解」（problem solving）的区分之上：过去 50 多年里，生物学、艺术和工业设计等领域的研究者持续考察人们如何识别、界定并重新表述待解决的问题，而不只是如何求解一个已经被给定的问题。文章的核心论点是，这套强调探索、反复试错与重构问题的研究传统，与当前 AI 模型的训练和使用方式相冲突，理解这一区分是理解其后续论证的前提。

**「社区讨论」** 评论者对标题与结论存在分歧：gavmor 认为标题把文章说反了，文章实际批评的是 AI 忽视问题解决研究；iainmerrick 则主张，只要人类继续负责识别正确问题，AI 仍是检查假设和验证概念的强大工具。另有评论者用特斯拉与 Rivian 的自动驾驶路线对比，讨论“自动化”与“协作”两种人机分工。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.fast.ai/posts/2026-12-09-problem-finding/">AI Undermines Decades of Research on Effective Problem Solving ...</a></li>

</ul>
</details>

**标签**: `#AI problem solving`, `#problem finding`, `#human-AI collaboration`, `#design research`, `#AI limitations`

---

<a id="item-tech-news-10"></a>
### [加拿大通过 Bill C-22，VPN 商 Windscribe 宣布退出](https://news.ycombinator.com/item?id=50927980) ⭐️ 7.0/10

一篇 Hacker News 帖子称，加拿大已通过 Bill C-22。据 Canadian Civil Liberties Association 的说法，该法允许政府在没有司法授权的情况下，命令任何数字服务，包括消息应用、智能家居设备、笔记本电脑或手机，在其产品中构建监控工具；该法还可强制这些服务记录用户位置、互动对象和使用过的应用，保留最多 6 个月，且相关义务可秘密施加。加拿大 VPN 提供商 Windscribe 表示不会遵守，并宣布撤出加拿大。该帖称该法案遭到加拿大立法机构中所有反对党的反对；上述核心指控来自倡导组织提供的链接材料，而非独立技术分析。

hackernews · slopinthebag · 12月16日 23:44

**「立法进程与业界反弹」** C-22 并非突然出现：据 Windscribe 的 Yegor 在讨论中所述，该法案于 2026 年 3 月提交，随后在媒体和公众几乎无声的情况下走完众议院与参议院程序。ID Times 的报道显示，该法案在通过众议院、送交参议院期间，公民自由团体已公开呼吁民众反对其中的监控条款。HyperSinc 的报道还称，在 48 小时内 Signal、Windscribe 与 NordVPN 先后公开威胁因后门要求而离开加拿大，其中 Windscribe 若要迁出，需要搬迁的是公司注册地而非单纯切换服务器。

**「对加密服务与 VPN 可用性的影响」** 对加拿大用户而言，直接后果是本地可用的隐私工具可能减少：Windscribe 已表示不会遵守 C-22 并撤出加拿大，Signal 和 Meta 则警告该法案会使端到端加密在技术上无法实现，若这些公司跟进，用户将失去部分加密通信或 VPN 选项。继续在加拿大提供服务的公司还需评估是否会被秘密要求建立数据收集与访问能力，这会直接影响产品架构和合规成本。

**「社区讨论」** Windscribe 的 Yegor 在评论中称，C-22 于 2026 年 3 月提出，在媒体和公众几乎未关注的情况下走完众议院和参议院程序，并呼吁公众尽早关注立法。评论者还以美国 CALEA 系统被 Salt Typhoon 利用为例，认为强制访问机制本身会形成攻击面，并预计法案最严厉部分可能面临《权利与自由宪章》第 8 条挑战；也有用户担心，若 Signal 退出加拿大，将缺少替代品。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://id-times.com/news/canadians-are-running-out-of-time-to-oppose-bill-c-22/">Canadians Are Running Out Of Time To Oppose Bill C - 22 - ID Times</a></li>
<li><a href="https://hypersinc.com/article/canadas-tech-exodus-vpn-giants-join-signal-in-threatening-to-leave-1779447689375">Canada &#x27;s Tech Exodus: VPN Giants Join Signal in... — HyperSinc</a></li>
<li><a href="https://hypersinc.com/article/canadas-tech-exodus-vpn-giants-join-signal-in-threatening-to-leave-1779447689375">Canada &#x27;s Tech Exodus: VPN Giants Join Signal in... — HyperSinc</a></li>
<li><a href="https://www.techradar.com/vpn/vpn-privacy-security/meta-warns-it-may-pull-encrypted-services-from-canada-over-controversial-bill-c-22">Meta warns it may pull encrypted services from Canada ... | TechRadar</a></li>
<li><a href="https://menafn.com/1111131735/Yanik-Guillemette-Bill-C-22-Could-Trigger-A-Canadian-Tech-Exodus-As-AI-Cloud-And-Cybersecurity-Companies-Reevaluate-Canada">Yanik Guillemette: Bill C - 22 Could Trigger A Canadian Tech Exodus...</a></li>

</ul>
</details>

**标签**: `#privacy`, `#surveillance`, `#canada`, `#tech-policy`, `#vpn`

---

<a id="item-tech-news-11"></a>
### [PHP 预告严重安全更新，受影响版本未说明](https://www.php.net/archive/2026.php) ⭐️ 7.0/10

PHP 项目预告将发布一次被标为“严重”（critical）的安全更新，使用 PHP 运行时的站点和自托管服务需要关注，但现有材料没有给出受影响版本、漏洞编号或具体发布时间。该更新尚未发布，因此目前只是安全预警，还不是已经落地的补丁说明。评论者 wnevets 引述称，被评为 CRITICAL 的问题需要非默认配置或较少见的环境才能触发，这一范围判断仍应以 PHP 正式公告为准。

hackernews · xd · 12月16日 19:56 · [社区讨论](https://news.ycombinator.com/item?id=50925121)

**「背景」** PHP 官网的发布说明称，该安全版本修复 CVE-2026-109618 和 CVE-2026-109619 两个可导致未认证远程代码执行的严重漏洞，并点名 PHP 8.5 用户应立即更新，称没有完整缓解措施、更新是唯一安全选择。所给条目本身只称发布“即将到来”，未提供确切日期、受影响分支或漏洞细节，因此上述技术信息来自 PHP 站点，而非条目正文。

**「运维影响」** 对依赖发行版仓库或容器镜像的自托管团队来说，实际动作是提前核对 PHP 版本，并在补丁发布后尽快安排升级与回归验证；评论者报告 Ubuntu 推送较慢、Nextcloud 官方 Docker 镜像的修复说明不清，说明不能假定上游发布后所有部署渠道会同步就绪。

**「社区讨论」** mort96 表示已难以承受需要每月处理运行时严重安全更新的自托管维护，并点名 Ubuntu 更新较慢和 Nextcloud 官方 Docker 镜像沟通不足；GrayHerring 则认为技术债只能推迟、无法逃避。上述均为评论者个人经验和判断，不构成对此次更新影响范围的独立确认。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.php.net/">PHP</a></li>

</ul>
</details>

**标签**: `#PHP`, `#security`, `#vulnerability`, `#open source`, `#runtime`

---

<a id="item-tech-news-12"></a>
### [Google 发布 Gemini Live 1 与 Gemini Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/) ⭐️ 7.0/10

Google 发布 Gemini Live 1 和 Gemini Live Duplex 1，分别面向生产环境的实时语音代理和实验性实时双工代理。开发者可在 Google AI Studio 试用，或通过基于 WebRTC/WebSocket 的 Live Interactions API 构建，对应模型标识为 gemini-live-1 和 gemini-live-duplex-1。公告称 Duplex 1 支持异步工具调用和 Google Search grounding，并提供开发者文档、模型对比指南与定价信息；Live 1 则用于升级 AI Studio 和 Gemini API 中的生产语音代理。

hackernews · acossta · 12月16日 20:07 · [社区讨论](https://news.ycombinator.com/item?id=50925298)

**「背景」** 全双工指模型不必等用户说完再回应，而是可以同时听、看和说，并在对话中插话或对屏幕内容作出反应；Google 的模型卡称 Gemini Live Duplex 1 是其首个全双工音视频模型，主要基于 Gemini 3 Pro，并借助 Gemini 4 Hydrogen 扩展能力，且主要针对英语优化、支持 2000 多种声音。Horizon 12 月 15 日日报曾报道，Gemini 应用中的代理功能已包含 Gemini Live；此次发布则把相关实时语音能力以面向生产的 Gemini Live 1 和实验性的 Gemini Live Duplex 1 模型及 API 形式提供给开发者。

**「对开发者的影响」** Google 将 Gemini Live Duplex 1 定位为以英语为主要优化对象，非英语场景的语音质量和一致性可能波动；因此，面向多语言用户的团队需要在上线前单独进行语音质量与一致性测试。模型卡还提示，启用扩展能力时可能消耗更多 token，开发者应把这一点纳入成本评估。

**「社区试用反馈」** 有评论者报告，在 AI Studio 使用 gemini-live-duplex-1 对话几分钟后音频开始滞后，屏幕转录比实际听到的内容快几句，并希望这是 AI Studio 的界面问题而不是模型问题。另有人用麦克风和扬声器外放测试 Live 1 时，模型无法隔离自己的声音，出现自问自答；也有评论称初步试用感觉良好。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://9to5google.com/2026/12/14/gemini-app-agent/">2026-12-15 — Google rolls out Gemini agent with persistent, proactive chats in four countries</a></li>
<li><a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/">Gemini Live 1 and Gemini Live Duplex 1</a></li>
<li><a href="https://deepmind.google/models/model-cards/gemini-live-duplex-1/">Gemini Live Duplex 1 - Model Card — Google DeepMind</a></li>
<li><a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/">Gemini Live 1 and Gemini Live Duplex 1</a></li>
<li><a href="https://deepmind.google/models/model-cards/gemini-live-duplex-1/">Gemini Live Duplex 1 - Model Card — Google DeepMind</a></li>

</ul>
</details>

**标签**: `#Gemini`, `#voice agents`, `#real-time AI`, `#developer APIs`, `#Google`

---

<a id="item-tech-news-13"></a>
### [Alpöge–Anon–Claude 41 条定理出现后续合集](https://math.mit.edu/~drew/alpoge-anon-claude/further/index.html) ⭐️ 7.0/10

一个标题为“Further theorems beyond the 41 dropped by Alpöge–Anon–Claude”的页面已发布，定位是在 Alpöge–Anon–Claude 的 41 条定理之外收录更多定理。给定材料没有提供这些定理的清单、证明或形式化验证状态，因此无法独立确认其数量、内容和新颖性。Hacker News 讨论中，一名评论者称 Neon（xhigh）在前一天预测了其中数条，并附上截图和预测列表，但这是评论者的说法，不是已验证的事实。对关注 AI 辅助数学发现的研究者来说，目前能确认的只是出现了这样一个后续页面，而不是这些结果已被验证或已被学界接受。

hackernews · throwway262515 · 12月16日 19:15 · [社区讨论](https://news.ycombinator.com/item?id=50924467)

**「背景」** 此前一轮工作的核心是 Alpöge 发布的 41 个 Lean 文件；相关验证页逐项列出这些文件所证明的陈述（tool-2-1）。这次页面收集的是那 41 条之外的补充定理，讨论帖援引仓库 README 称其中列出了 62 个不在已发布陈述中的定理（tool-2-3）。

**「影响」** 评估这类“模型预测定理”说法时，实际核验至少需要对照正式定理陈述、证明来源和页面公开时间；仅凭截图、gist 列表或标题，无法判断预测是否发生在公开之前，也无法判断定理是否已被机器验证。

**「社区讨论」** 一名评论者称 Neon（xhigh）提前预测了其中数条，并给出截图和列表；其他评论者则争论“猜中结论”是否等于理解证明，并追问这些系统能否提出新猜想，而不只是解决已有问题。另有评论以 T\_4\(64^300\) 这样的大数为例，指出巨大数字在纯数学证明中并不罕见。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://math.mit.edu/~drew/alpoge-anon-claude/index.html">Verification of the Alpöge – Anonymous – Claude Lean proofs</a></li>
<li><a href="https://news.ycombinator.com/item?id=50924467">Further theorems beyond the 41 dropped by Alpöge – Anon – Claude</a></li>

</ul>
</details>

**标签**: `#AI for mathematics`, `#theorem proving`, `#LLMs`, `#research`, `#mathematical discovery`

---

<a id="item-tech-news-14"></a>
### [Opensky：OpenAI Skydive 的开源本地推理替代方案](https://github.com/saadkamal/opensky) ⭐️ 7.0/10

Opensky 是作为 OpenAI Skydive 的开源替代项目出现的，支持使用本地模型，面向希望避免把设备数据交给 OpenAI 等供应商的语音识别与无障碍工作流用户。Hacker News 评论者注意到，该项目在约两天内积累了 356 个提交，来自多名贡献者，而且并非全是琐碎改动。不过，也有人指出演示视频被加速（文档称 73 秒，视频为 33 秒）且 AI 配音是后期添加的，并质疑其毫秒级“延迟”只适用于转写、完整步骤仍然串行；现有材料没有提供代码内容或独立测试，因此代码质量、真实端到端延迟和竞争能力仍不确定。

hackernews · alfanick · 12月16日 15:19 · [社区讨论](https://news.ycombinator.com/item?id=50920909)

**「背景」** Skydive 是 OpenAI 为 ChatGPT 提供的 macOS 电脑控制功能，可让用户用文字或语音指令让它实时查看并操作 Mac。Horizon 12 月 15 日日报曾报道，OpenAI 当时开始推送 Skydive，并称其基于 GPT-6.1 Terra、比旧能力快 17 倍，在 OSWorld 2.1 上完成任务约需 2 分钟，而旧方法约需 11 分钟。Opensky 以开源替代方案出现；社区讨论中，有评论者把本地推理视为主要动机，担心 Skydive 这类方案需要让模型提供商访问设备上的数据。

**「对采用者的实际影响」** 对不愿把设备数据交给云端大模型的使用者，Opensky 提供的实际选项是在 macOS、Windows 和 Linux 上通过 Ollama 与 Whisper 完全离线运行，或改用 ChatGPT、Gemini Live 走云端。开发者若据此评估采用，需要自行实测端到端延迟：社区指出演示视频被加速（文档记录 73 秒、视频仅 33 秒），且语音转写之后的步骤仍是串行执行，因此毫秒级延迟数字不能直接视为完整语音控制流程的体验指标。

**「社区讨论」** 评论者一方面称赞项目在极短时间内出现大量来自多名贡献者的提交，并认为本地模型对不愿把设备数据交给大模型供应商的语音与无障碍用户有价值；另一方面有人质疑演示被加速、配音为后期制作，以及毫秒级延迟只覆盖转写而非完整串行流程。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://openai.com/index/meet-skydive/">Meet Skydive | OpenAI</a></li>
<li><a href="https://github.com/saadkamal/opensky/releases">Releases · saadkamal/opensky · GitHub</a></li>
<li><a href="https://gitdiscover.org/repositories/saadkamal/opensky">opensky by saadkamal - GitHub Repository Analysis</a></li>
<li><a href="https://openai.com/index/meet-skydive/">2026-12-15 — OpenAI claims Skydive makes ChatGPT macOS computer control 17x faster</a></li>

</ul>
</details>

**标签**: `#open-source`, `#speech-recognition`, `#local-inference`, `#AI-tools`, `#accessibility`

---

<a id="item-tech-news-15"></a>
### [Redis 确认开发系统入侵：26 个客户数据库备份被窃](https://redis.io/blog/security-incident-redis-development-systems-122026/) ⭐️ 7.0/10

Redis 已确认其开发系统发生安全事件，26 个客户数据库的备份被取走，合计 8.4 MB。Redis 通过官方博客披露了这一范围，但现有材料未说明攻击入口、备份中具体包含哪些数据，以及是否已通知所有受影响客户。

hackernews · wondersky · 12月16日 18:45 · [社区讨论](https://news.ycombinator.com/item?id=50923985)

**「背景」** Redis 的开发系统在 12 月 14 日发生安全事件；据事故说明，攻击者利用窃取的 GitHub 令牌进入相关系统，Redis 随后轮换 APT 签名密钥。GitHub 令牌是访问代码仓库和自动化流程的凭证，泄露后可用于读取或修改开发环境中的资源。

**「用户需采取的行动」** 使用 Redis 官方 APT 仓库的运维人员需要更新 Redis 轮换后的签名密钥，否则后续通过 apt 获取更新可能因密钥不匹配而失败；Redis 表示已核查软件发布环节。对于备份被窃取的 26 个数据库客户而言，这些备份中的数据应被视为已泄露，因为攻击者是通过窃取的 GitHub 令牌取得它们的。

**「社区讨论」** 评论者 koolba 提出，访问令牌除读写范围和时间限制外，还应按预计读取的数据量设限，避免为小范围读取签发的临时令牌能够下载全部历史数据。Lucasoato 则称赞 Redis 的披露清晰透明，并点名 HashiCorp（或 IBM）应当效仿。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://redis.io/blog/security-incident-redis-development-systems-122026/">Security Incident: Redis development systems | Redis</a></li>
<li><a href="https://vinish.dev/redis-security-incident-github-tokens-26-backups-apt-key">Redis Security Incident: Stolen GitHub Tokens, 26 Exposed ...</a></li>
<li><a href="https://redis.io/blog/security-incident-redis-development-systems-122026/">Security Incident: Redis development systems | Redis</a></li>
<li><a href="https://vinish.dev/redis-security-incident-github-tokens-26-backups-apt-key">Redis Security Incident: Stolen GitHub Tokens, 26 Exposed ...</a></li>

</ul>
</details>

**标签**: `#redis`, `#security-incident`, `#data-breach`, `#cloud-security`, `#open-source`

---

<a id="item-tech-news-16"></a>
### [Cloudflare Workers 推出 OIDC 凭证绑定，令牌不进 Worker 代码](https://blog.cloudflare.com/oidc-workers-bindings/) ⭐️ 7.0/10

Cloudflare 在 Workers 运行时以开放测试（open beta）形式推出两个新绑定：federated\_credentials 和 oidc\_tokens。前者向 Worker 暴露一个受限的 fetch\(\) 接口，由运行时自动完成鉴权，目前内置支持 AWS、Google Cloud、Anthropic 和 OpenAI，后续还会增加更多服务商；后者通过 getToken\(\) 返回原始签名的 OIDC JWT，供自定义服务商和内部 API 使用。Cloudflare 称，OIDC 令牌与外部服务返回的短期凭证都不会进入 Worker 代码，因此无法被 Worker 泄露。文中示例使用 compatibilityDate 2026-12-07，Worker 首次部署会获得固定 WORKER\_ID，改名不变，删除后重建则会改变。

rss · Cloudflare Blog · 12月16日 14:00

**「背景」** OIDC 工作负载身份的核心，是让平台签发一个短期的、带签名的 JWT，应用再用它向外部服务换取临时凭证，从而替代长期有效的静态密钥；但按文章的说法，执行这次交换的代码（无论是在应用里还是在出口代理里）内存中仍会同时持有这个 JWT 和换回来的临时凭证。Cloudflare Workers 此前已有的 capability bindings 让 Worker 绑定 KV、D1 等服务时根本拿不到 API key，因此也无从泄露；文章称这一保证此前止步于 Worker 访问外部云或推理服务之时，而这次的两个新绑定正是把同一思路延伸到跨云边界。

**「接入影响」** 采用 federated\_credentials 时，需要在 AWS 等云平台把 Cloudflare 的 /federated 签发者注册为 IAM OIDC 身份提供方，并将角色信任策略的 sub 固定为 worker:&lt;WORKER\_ID&gt;；由于删除并重建 Worker 会更换 ID，同名的重建实例无法接管原角色。该功能仍处于开放测试阶段，生产使用前需要评估其可用性与稳定性。

**标签**: `#Cloudflare Workers`, `#OIDC`, `#security`, `#secrets management`, `#serverless`

---

<a id="item-tech-news-17"></a>
### [苹果与美光达成 85 亿美元协议，2028 年起在美生产调制解调器内存](https://www.macrumors.com/2026/12/16/apple-strikes-us-memory-deal/) ⭐️ 7.0/10

苹果与美光宣布达成 85 亿美元协议：美光将从 2028 年起在弗吉尼亚州马纳萨斯工厂为苹果生产 LPDDR5X 内存，用于苹果未来自研 5G 调制解调器，生产预计延续至下个十年。该工厂将成为美国首家采用 1-alpha 工艺生产 LPDDR5X 的设施。美光还将额外投入至少 10 亿美元扩建该厂，使其在弗吉尼亚州的投资总额超过 35 亿美元，项目预计支持逾 3100 个岗位。

telegram · zaihuapd · 12月16日 15:15

**「背景」** LPDDR5X 是面向移动设备的低功耗内存标准，在手机中通常与基带/调制解调器紧密配合工作；1-alpha（1α）则是 DRAM 制造的一代工艺节点代号，决定同一晶圆上能产出多少内存芯片。由于这些内存是按苹果自研蜂窝调制解调器的规格定制的，供货条款把工艺代际、生产地点和配套用途绑定在同一份协议中。

**「影响」** 对苹果而言，这项协议为其未来自研 5G 调制解调器增加了一个美国本土内存供应来源，但相关内存要到 2028 年才投产，短期内不影响现有调制解调器内存供应。对美光而言，马纳萨斯工厂需要实际实现 1-alpha 工艺 LPDDR5X 生产并完成至少 10 亿美元扩建，协议中的产能与岗位目标才会落地。

**标签**: `#Apple`, `#Micron`, `#semiconductor manufacturing`, `#LPDDR5X`, `#supply chain`

---

<a id="item-tech-news-18"></a>
### [美国四州起诉多家中美 AI 公司，寻求强制独立安全监管](https://www.cnbc.com/2026/12/16/four-states-sue-anthropic-openai-meta-spacex-over-safety-concerns.html) ⭐️ 7.0/10

罗德岛、肯塔基、新墨西哥和新罕布什尔四州总检察长在罗德岛联邦地区法院起诉 Anthropic、OpenAI、Meta、SpaceX、Alphabet，以及阿里巴巴、DeepSeek、月之暗面、智谱，指控这些公司竞相开发更先进模型却未妥善处理既有安全问题。四州请求法院强制实施独立安全监管、认定公司须为模型造成的损害担责，并保护举报人。他们还申请初步禁令，要求在美国公司证明其系统足够安全之前，禁止其训练或发布前沿模型。所给材料仅来自 Telegram 聚合频道对 CNBC 报道的转述，未附诉状或法院文件，具体诉求和被告范围尚待独立核实。

telegram · zaihuapd · 12月16日 15:33

**「诉讼背景」** 这起诉讼由罗德岛、肯塔基、新墨西哥和新罕布什尔四州总检察长在罗德岛联邦地区法院提起，被告既包括美国 AI 公司，也包括 DeepSeek、阿里巴巴等中国公司。四州并未寻求金钱赔偿，而是主要请求法院发布初步禁令并建立独立安全监督；Axios 报道称，起诉材料还引用了 16 名举报人和专家关于未发布模型的指控。

**「潜在影响」** 若法院批准初步禁令，被告中的美国公司在诉讼期间可能被迫暂停前沿模型的训练或发布，使用这些模型更新产品或部署应用的开发者和企业需为发布节奏中断做准备；中国被告是否受同样限制，材料未说明。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.theguardian.com/us-news/2026/dec/16/states-lawsuit-ai-child-safety">Four states sue US and Chinese AI giants in demand for safety ...</a></li>
<li><a href="https://www.axios.com/2026/12/16/state-lawsuit-openai-anthropic-ai">States sue OpenAI , Anthropic , other top companies to halt frontier AI</a></li>

</ul>
</details>

**标签**: `#AI 监管`, `#AI 安全`, `#诉讼`, `#AI 政策`, `#前沿模型`

---
{% endraw %}
