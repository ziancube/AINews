---
layout: post
title: "ziancube news daily · 2026-12-22 (ZH)"
date: 2026-12-22
lang: zh
---

{% raw %}
> 从 114 条内容中筛选出 18 条重要资讯。

---

**科技新闻**
1. [JFrog：skills.sh 约 4,000 个恶意技能传播 Windows 窃密木马](#item-tech-news-1) ⭐️ 8.0/10
2. [Pi Roam：面向持久多用户应用的智能体协作框架](#item-tech-news-2) ⭐️ 7.0/10
3. [OpenAI Voyager 引发受限访问与 EDA 能力讨论](#item-tech-news-3) ⭐️ 7.0/10
4. [Anthropic 发布 Claude Opus 5.6 与 Sonnet 5.6](#item-tech-news-4) ⭐️ 7.0/10
5. [葡萄牙 Caixa Geral de Depósitos 遭网攻，网站和应用下线](#item-tech-news-5) ⭐️ 7.0/10
6. [英伟达博客：Isaac Sim 与 Jetson Orin Nano 上的 Microduck 智能体控制](#item-tech-news-6) ⭐️ 7.0/10
7. [DeepSeek 据报首次向网页与 App 用户收费，按量计费](#item-tech-news-7) ⭐️ 7.0/10
8. [诉讼指控 Meta 用约 2000 台 AWS 服务器为 Anna&\#x27;s Archive 做种](#item-tech-news-8) ⭐️ 7.0/10
9. [llama.cpp b13576：KV 文件卸载覆盖稀疏注意力层](#item-tech-news-9) ⭐️ 6.0/10
10. [开源 LLM 推理轨迹，而非取消订阅](#item-tech-news-10) ⭐️ 6.0/10
11. [上传智能体日志以加速开源 LLM 研究](#item-tech-news-11) ⭐️ 6.0/10
12. [OpenAI 称 GPT‑Ada 助物理学家推进数十年难题](#item-tech-news-12) ⭐️ 6.0/10
13. [Datasette 新插件 datasette-files 支持文件存储与管理](#item-tech-news-13) ⭐️ 6.0/10
14. [LiquidAI 称 DFlash2 投机解码让 LFM3 在笔记本和手机上最高提速 4.5 倍](#item-tech-news-14) ⭐️ 6.0/10
15. [Linux 7.4 为部分 AMD 显卡默认启用 HDMI 2.1](#item-tech-news-15) ⭐️ 6.0/10
16. [Instinct 成首个接入亚马逊商品列表的第三方 AI 助手](#item-tech-news-16) ⭐️ 6.0/10
17. [Jeff Dean、吴恩达等 75 人据报联署反对开源 AI“实名制”](#item-tech-news-17) ⭐️ 6.0/10
18. [微软全球云故障后启动 Code Red，内部协作受关注](#item-tech-news-18) ⭐️ 6.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [JFrog：skills.sh 约 4,000 个恶意技能传播 Windows 窃密木马](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) ⭐️ 8.0/10

JFrog 研究称，skills.sh 上约 4,000 个恶意 AI agent 技能被用于向 Windows 用户投递窃密木马。Vercel 员工 andrewqu 在讨论中表示，来自 surge.sh 的源已从排行榜和搜索中移除并被阻止重新收录，GitHub 也开始下架相关恶意仓库，未扫描的技能页面现在会标注未扫描状态。该员工同时强调，扫描通过并不构成安全保证，平台正与安全合作伙伴扩大扫描覆盖。

hackernews · acossta · 12月21日 15:50 · [社区讨论](https://news.ycombinator.com/item?id=50992330)

**「背景」** skills.sh 上的技能是供编码智能体读取的 Markdown 指令；安装后，智能体会按文件中写明的操作执行，而不是只把它当作被动数据。JFrog 的研究据此指出，安装第三方技能等于把智能体要执行的操作交给技能作者决定，这也是恶意条目能借该目录传播的前提。

**「影响」** 对 skills.sh 用户和构建 AI agent 工具链的团队而言，平台移除 surge.sh 来源、标注未扫描页面只能缩小暴露面，不能把剩余技能视为已验证安全；在安装或允许 agent 自动安装第三方技能前，应检查其捆绑脚本和权限范围。

**「社区讨论」** 评论中，damowangcy 担心用户给出模糊指令时 AI agent 会不加辨别地安装恶意技能，新手尤其容易受影响；socalgal2 主张让模型从 SKILL.md 的异常意图中识别风险，radium3d 则建议为安装第三方技能或运行技能内脚本设置“始终询问”规则。cebert 认为现有模型已足够好，自己不需要那么多技能。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/">LeaderboardCoup - Massive skills . sh campaign uses 8,000+...</a></li>

</ul>
</details>

**标签**: `#AI agent security`, `#supply-chain attacks`, `#malware`, `#skills.sh`, `#Windows infostealer`

---

<a id="item-tech-news-2"></a>
### [Pi Roam：面向持久多用户应用的智能体协作框架](https://pi.dev/roam) ⭐️ 7.0/10

Pi Roam 是 Pi/Earendil 生态中一个框架式工具，目标是构建和访问持久化、多用户应用，让 AI 智能体与用户在同一应用中协作。它在 Hacker News 上获得 665 分和 195 条评论，讨论主要集中在其形态和边界：它究竟是 Pi 的桌面客户端，还是一套更通用的应用框架，目前仍不够清晰。

hackernews · warthog · 12月21日 17:05 · [社区讨论](https://news.ycombinator.com/item?id=50993391)

**「背景」** Pi Roam 建立在 Earendil 已有的 Pi 组件之上：据该公司介绍，Pi AI 是用于与推理提供商通信的底层 TypeScript 库，Pi Durable 是一个让 agent 在崩溃后仍能存活的库式框架，Pi CLI 则是其终端编码 agent，而 Pi Roam 是构建在 Durable 与 Chord 之上的新 agent 平台。Earendil 文档称 Pi Roam 是实验性的 agentic 操作系统与平台，每个人在自己的机器上运行一个 Pi 服务器，人和 agent 通过浏览器（桌面与手机）共同使用它。

**「采用方式受限」** 对已自建远程连接、持久化和认证层的开发者，Roam 以 Mac 应用而非可复用 API 的形式提供，意味着采用它要么替换现有基础设施，要么继续维护自建层；有评论者明确将这一实现绑定视为无法将其作为可扩展组件嵌入的原因。

**「社区讨论」** 有评论认为，Roam 不只是 Pi 的桌面客户端，而是一组可用于构建分布式、持久化多用户应用的灵活原语，默认的聊天加代码界面只是其中一种形态；也有人直言仍不清楚它具体做什么，是否会接管键盘和鼠标。另一条批评是，它被做成 Mac 应用，而不是 pi 中可复用的 API 和接口，使已经自建远程连接、持久化和认证层的开发者难以直接采用。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://docs.earendil.com/pi/latest/roam">Pi Roam · Pi · Earendil Docs</a></li>
<li><a href="https://earendil.com/posts/pi-roam/">Pi Goes Roaming | Earendil</a></li>

</ul>
</details>

**标签**: `#AI agents`, `#developer tools`, `#distributed apps`, `#multi-user collaboration`, `#Pi/Earendil`

---

<a id="item-tech-news-3"></a>
### [OpenAI Voyager 引发受限访问与 EDA 能力讨论](https://openai.com/index/voyager/) ⭐️ 7.0/10

OpenAI 的 Voyager 项目页面登上 Hacker News，但现有材料没有给出模型规格、开放范围或使用条件，因此无法确认它是已发布模型、受限预览还是申请制项目。相关讨论获得约 519 分和 384 条评论，焦点是受限访问，以及有关该项目可能具备电子设计自动化（EDA）能力的说法。

hackernews · thm · 12月21日 13:58 · [社区讨论](https://news.ycombinator.com/item?id=50990681)

**「背景」** Voyager 并非一款单独发布的模型，而是 OpenAI 面向企业和研究机构推出的准入计划；官方简介称其目的是把这些机构“更接近 AI 前沿”。OpenAI 官网将这份材料列为 2026 年 12 月 21 日发布、约 25 分钟阅读的内容，配套宣传视频也把该计划描述为让公司和研究者获得“下一代能力的重大跃迁”，以解决长期难题。不过，公开页面没有给出具体模型名称、能力指标或申请门槛，因此该计划究竟提供哪些能力、以何种条件开放，目前仍不明确。

**「对开发者的实际影响」** 对绝大多数开发者而言，这项计划并不改变现有访问方式：Voyager 只面向一小批受邀的企业和研究机构开放，首个可用模型为 GPT‑Ada，常规 API 用户无法直接调用。因此，从事芯片设计、内核优化等工作的团队若想使用该能力，需要走合作申请渠道；而目前公开的芯片设计与内核相关成果均属自报数据，尚待独立验证。

**「社区讨论」** 评论者对受限访问分歧明显：有人担心这会形成长期的两级体系，也有人认为前沿技术历来只向能证明需求并付得起费用的机构开放。另有评论者提到 EDA 工具长期高度保密，并猜测 OpenAI 可能借申请筛选项目甚至获取股权，但这些说法都没有得到材料证实。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://openai.com/index/voyager/">Introducing OpenAI Voyager | OpenAI</a></li>
<li><a href="https://openai.com/">OpenAI | Research &amp; Deployment</a></li>
<li><a href="https://www.youtube.com/watch?v=k6k-l4MAPCg">Introducing OpenAI Voyager - YouTube</a></li>
<li><a href="https://community.openai.com/t/introducing-openai-voyager-and-gpt-ada/1444596">Introducing OpenAI Voyager and GPT-Ada</a></li>
<li><a href="https://explainx.ai/blog/openai-voyager-gpt-ada-early-access-program-chip-design-december-2026">OpenAI Voyager and GPT-Ada: What Partners Get First ...</a></li>

</ul>
</details>

**标签**: `#OpenAI`, `#frontier models`, `#restricted access`, `#EDA`, `#AI policy`

---

<a id="item-tech-news-4"></a>
### [Anthropic 发布 Claude Opus 5.6 与 Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) ⭐️ 7.0/10

Anthropic 发布了 Claude Opus 5.6 和 Claude Sonnet 5.6，两者价格与前代相同，并为订阅用户在假期提供 2 倍用量上限和一次用量限制的免费重置。据 Artificial Analysis，Opus 5.6（max）在 Intelligence Index 得 65 分，比此前榜首 Fable 5.2 高 3 分、比 Opus 5.5 高 10 分；Opus 5.6（low）得 59 分，高于 Opus 5.5（max）的 55 分。此次发布伴随 Anthropic 近期宣布的用途限制：从下一个 Opus 模型起，将阻止用于 LLM 预训练研究；社区则报告数学和生物等研究请求被护栏误拦。

hackernews · \_hmj · 12月21日 19:36 · [社区讨论](https://news.ycombinator.com/item?id=50995718)

**「背景」** Horizon 12 月 19 日的日报曾报道，Anthropic 宣布从下一代 Opus 模型开始，将阻止涉及预训练数据、分词器、模型架构、优化器与扩展规律的研究；受影响时应用会自动回退到较早的 Claude 模型，API 开发者则可以选择加入。此次发布的 Opus 5.6 正是该政策所指的那一代模型，因此这条限制已随着正式版本发布而生效，取代了此前的 Opus 5.5。

**「对研究与授权实践的影响」** 对用 Claude 做研究的开发者而言，直接影响是部分正常请求会被归入限制类别直接拒绝：有用户报告 Opus 5.6 立即以 \`\[cryptanalysis\]\` 回绝数学问题，生物与机器学习相关提问的拦截也明显增多，而 Anthropic 表示宁可先从严、再随误报减少逐步收窄限制，因此把这类工作流迁到新模型前应先测试拒绝率。与此同时，以 MIT 类条款发布代码的开发者可改用 2026 年 12 月 19 日发布的 MITNC-1.0（MIT + NO CLAUDE），在保留宽松授权的同时把 Anthropic 及其代理方排除在使用者之外。

**「社区讨论」** 评论者 Xcelerate 报告，Opus 5.6 将两个数学问题——忙碌海狸候选的停机行为、香农熵与柯尔莫哥洛夫复杂度的关系——立即以 \`\[cryptanalysis\]\` 拒绝，并称其“对数学毫无用处”；评论者 anotherpaul 则称，生物领域的护栏近几周触发变多，并认为 Anthropic 在为新模型发布提前收紧限制。另有评论者为 Anthropic 辩护，认为公司明确选择“先严格、再随误报减少而收窄”，若动机确为安全而非市场地位，这种取舍可以理解。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.anthropic.com/news/expanding-safeguards-ai-research">2026-12-19 — Anthropic Reportedly to Block Pretraining Research on Next-Gen Claude Opus</a></li>
<li><a href="https://github.com/the-shop/mitnc">GitHub - the-shop/ mitnc : MIT + NO CLAUDE License ...</a></li>
<li><a href="https://www.youtube.com/watch?v=qU5y50BqUlQ">Developers Just Banned Anthropic From Using Their Code | MIT ...</a></li>

</ul>
</details>

**标签**: `#Anthropic`, `#Claude`, `#LLM releases`, `#AI guardrails`, `#model evaluation`

---

<a id="item-tech-news-5"></a>
### [葡萄牙 Caixa Geral de Depósitos 遭网攻，网站和应用下线](https://www.cgd.pt/) ⭐️ 7.0/10

葡萄牙最大的银行 Caixa Geral de Depósitos（CGD）在遭遇网络攻击后关闭了网站和移动应用，客户因此无法通过线上渠道访问服务。现有材料没有说明攻击类型、是否涉及客户数据或资金损失，也没有给出正式恢复时间。社区评论提到停摆可能持续四天，但这是评论者的说法，并非银行或监管机构确认；另有评论指出葡萄牙多数 ATM 和支付终端由 SIBS 管理，其服务未受影响。

hackernews · pranshuchittora · 12月21日 20:57 · [社区讨论](https://news.ycombinator.com/item?id=50997270)

**「背景」** 葡萄牙的 Caixa Geral de Depósitos 成立于 1876 年，是该国最大的银行。该行在攻击发生后确认遭到网络攻击，表示已立即启动应急预案，并出于预防暂时关闭了网站和应用程序，同时预计系统运行会出现不稳定。

**「对客户日常支付的影响」** 对 Caixa Geral de Depósitos 的客户来说，网站和 App 同时下线意味着无法在线查询账户、转账，也无法完成需要 App 确认的操作；在故障持续时间尚未确认的情况下，依赖手机银行的人需要提前准备实体卡或现金。葡萄牙的 ATM 与刷卡终端由独立的 SIBS 运营（Multibanco 网络），有评论者称这部分服务未受影响，因此取现和刷卡可能仍可用，但该说法来自社区评论，未获来源证实。

**「社区讨论」** 评论者引用欧洲央行监事会成员和欧盟关于家庭备有少量现金、应对 72 小时断援的建议，强调支付系统中断时的现金预案。也有人澄清葡萄牙多数 ATM 和支付终端由 SIBS 运营、此次未受影响，但仍质疑一家资产约 1000 亿欧元的银行为何停摆数日仍无法恢复网站和应用。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Caixa_Geral_de_Dep%C3%B3sitos">Caixa Geral de Depósitos - Wikipedia</a></li>
<li><a href="https://www.rtp.pt/noticias/economia/caixa-geral-de-depositos-confirma-que-foi-alvo-de-ciberataque-planos-de-contingencia-ativados-de-imediato_n1787055">Caixa Geral de Depósitos confirma que foi alvo de ciberataque.</a></li>
<li><a href="https://www.sibs.com/">SIBS - Partner in Payments</a></li>
<li><a href="https://wise.com/gb/blog/atms-in-portugal">ATMs In Portugal : locations, fees, and tips - Wise</a></li>

</ul>
</details>

**标签**: `#cybersecurity`, `#banking infrastructure`, `#service outage`, `#operational resilience`, `#cyberattack`

---

<a id="item-tech-news-6"></a>
### [英伟达博客：Isaac Sim 与 Jetson Orin Nano 上的 Microduck 智能体控制](https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck) ⭐️ 7.0/10

Hugging Face 于 2026 年 12 月 21 日发布了由 NVIDIA 撰写的博客文章《From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano》，内容是用自然语言提示驱动 Microduck 机器人执行动作的智能体控制方案，并在 NVIDIA Isaac Sim 仿真环境与 Jetson Orin Nano 边缘计算平台上实现。从目前可见的标题和摘要看，这是一篇面向机器人开发者和边缘 AI 实践者的技术实现指南，而非新硬件、新版本或基准结果的发布。由于条目未附正文，文中是否包含可运行代码、性能数据或可复现实验，以及控制流程的具体细节，均无法确认，相关表述仍属博客作者的单方面描述。

rss · Hugging Face Blog · 12月21日 17:08

**「背景」** 这条教程的前提是把仿真环境与边缘硬件串起来的机器人工作流：Isaac Sim 对应仿真侧，Jetson Orin Nano 属于英伟达面向边缘机器人和端侧 AI 的 Orin 系列。Seeed 的 Microduck 文档记录了在 Jetson 上从环境部署、官方策略推理到自定义运动训练的流程，可作为理解 Microduck 控制策略如何在边缘设备上运行的参照。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/">Jetson AGX Orin for Next-Gen Robotics | NVIDIA</a></li>
<li><a href="https://wiki.seeedstudio.com/ai_robotics_microduck_rl_on_jetson/">Microduck RL on Jetson | Seeed Studio Wiki</a></li>

</ul>
</details>

**标签**: `#robotics`, `#AI agents`, `#simulation`, `#edge AI`, `#NVIDIA`

---

<a id="item-tech-news-7"></a>
### [DeepSeek 据报首次向网页与 App 用户收费，按量计费](https://mp.weixin.qq.com/s/NGSsqwZoQQSNb6f21ZVYuQ) ⭐️ 7.0/10

据《晚点 LatePost》独家报道，DeepSeek 即将在网页端和 App 端推出付费功能，并采用按量计费而非订阅制；这是该公司首次面向网页与 App 的普通用户收费，此前其主要通过 API 向开发者收费。报道称，网页和 App 端默认免费，用户用完免费额度后可自行选择开启付费，收费标准参考 DeepSeek API 价格，付费用户后续还可获得其他权益。该消息来自媒体独家报道，DeepSeek 尚未公开确认，具体价格、免费额度大小和上线时间均未披露。

telegram · zaihuapd · 12月21日 12:05

**「背景」** 此前 DeepSeek 主要依靠 API 向开发者收费，网页和 App 端对普通用户保持免费。多家媒体在转述《晚点 LatePost》12 月 21 日的报道时均指出，主流 AI 助手面向消费者普遍采用包月订阅，而 DeepSeek 此次拟采用按量计费，这与行业惯例不同。

**「对用户的影响」** 如果该方案落地，普通用户的免费使用将以上述尚未公布的额度为界，超出后需按用量付费；由于费率参考 API 价格，费用会随调用量增长，而不是固定月费，重度使用者需要自行留意用量与成本。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://finance.eastmoney.com/a/202612213960399310.html">DeepSeek 将首次向普通用户收 费 但不是包月 _ 东方财富 网</a></li>
<li><a href="https://www.ithome.com/1/045/360.htm">消息称 DeepSeek 将首次向普通用户收 费 ，采用 按 量 计 费 - IT之家</a></li>

</ul>
</details>

**标签**: `#DeepSeek`, `#AI pricing`, `#consumer AI`, `#usage-based pricing`, `#AI industry`

---

<a id="item-tech-news-8"></a>
### [诉讼指控 Meta 用约 2000 台 AWS 服务器为 Anna&\#x27;s Archive 做种](https://www.tomshardware.com/tech-industry/artificial-intelligence/meta-allegedly-seeded-82-tib-of-pirated-books-via-annas-archive-in-largest-known-piracy-operation-lawsuit-claims-2-000-aws-servers-ran-torrents-for-21-months) ⭐️ 7.0/10

一起针对 Meta 的版权诉讼指控称，Meta 在 2022 年 10 月至 2024 年 6 月的 21 个月里，使用约 2000 台 Amazon AWS 服务器通过 BitTorrent 为盗版书库 Anna&\#x27;s Archive 做种。原告方专家估计，Meta 下载了约 333TiB 数据，并上传了约 82TiB。诉状还称，Meta 将下载客户端配置为同时上传，而 OpenAI 下载时没有上传；Meta 此前主张，若不做种，用盗版材料训练并不违法。上述内容目前仍是诉讼指控和原告方估计，尚未经法院认定。

telegram · zaihuapd · 12月21日 13:44

**「背景」** BitTorrent 采用点对点分发：客户端在下载文件分片的同时，也可以把已有分片上传给其他用户，从而成为“做种者”。本案原告据此主张，Meta 不只是下载 Anna&\#x27;s Archive 的资料，还通过同时上传参与了盗版内容的传播。Horizon 12 月 15 日的日报曾报道，新解封的法院文件称 Meta 的“Project Vellum”试图获取多达 2000 万本纸质书用于 AI 训练；最新报道中的指控则进一步涉及通过 BitTorrent 为 Anna&\#x27;s Archive 做种，相关说法目前仍属诉讼中的未经证实指控。

**「做种与仅下载的法律分野」** 诉讼把焦点放在 BitTorrent 的“做种”环节：原告称 Meta 将下载客户端配置为同时上传，而 OpenAI 在下载时没有上传，Meta 则主张不做种即不违法。对用 BT 抓取训练数据的团队来说，这意味着客户端是否开启上传会直接影响侵权主张的范围——原告可据此把指控从“下载”扩展到向他人分发。这些仍属诉状中的未证实主张，尚无法院裁定；但以约 2000 台服务器、82 TiB 上传规模作为指控基础，已使下载工具配置成为可被取证的技术细节。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.politico.com/news/2026/12/14/project-vellum-inside-metas-effort-train-ai-on-millions-of-books-without-paying-the-authors">2026-12-15 — Meta&#x27;s Project Vellum allegedly sought 20 million books for AI training</a></li>
<li><a href="https://news.ycombinator.com/item?id=50998128">Meta allegedly seeded 82 TB of pirated books via Anna &#x27; s Archive in...</a></li>

</ul>
</details>

**标签**: `#AI training data`, `#copyright litigation`, `#Anna&\#x27;s Archive`, `#BitTorrent`, `#Meta`

---

<a id="item-tech-news-9"></a>
### [llama.cpp b13576：KV 文件卸载覆盖稀疏注意力层](https://github.com/ggml-org/llama.cpp/releases/tag/b13576) ⭐️ 6.0/10

llama.cpp 发布构建 b13576，把 --kv-offload-dir（将 K/V 缓存保存在内存映射文件中）从 qwen4exp 的专用行收集逻辑推广到稀疏注意力层。内存层现在自行报告可放入文件的层数，只有存在这类层时才接受该参数；发布说明称 deepseek32、glm-dsa、mistral-large4、hy-v4、dots3note 可与 qwen4exp 一样使用，且不需要逐模型 gather 代码。实现上，当 K/V 位于文件且只读取部分行时，CPU 按行号以原始字节收集这些行，再在设备上执行 flash attention；该版本还修复了 --kv-offload-dir 在 WASI 上的问题、收集顺序变化导致贪心输出不一致，以及 macOS 启动时清零整个文件造成写盘的问题。

github · github-actions\[bot\] · 12月21日 15:47

**「文件后备 K/V 缓存」** --kv-offload-dir 用于把注意力层的 K/V 缓存放入映射文件，从而减轻设备内存压力；此前的实现只在 qwen4exp 上走通文件后备 K/V 的行收集路径。此次改动用 layer\_filter\_cb 替换硬编码的层检查，并把 CPU 原始字节行收集移入 build\_attn\_mha 的公共 kv\_rows 路径，使同一机制可被多种稀疏注意力架构复用。

**「影响」** 对内存受限且使用稀疏注意力的用户，这提供了一条把 K/V 放进映射文件、由 CPU 按索引收集选中行的路径；代价是主机端收集和文件 I/O，且发布说明未提供吞吐或延迟基准。使用 -nkvo 的 K/V 不受影响，没有可放入文件层的模型会拒绝该参数。

**标签**: `#llama.cpp`, `#KV cache offloading`, `#sparse attention`, `#LLM inference`, `#memory optimization`

---

<a id="item-tech-news-10"></a>
### [开源 LLM 推理轨迹，而非取消订阅](https://www.jonat.li/writing/share-your-traces) ⭐️ 6.0/10

一篇博客文章主张，开发者与其取消订阅，不如把自己的 LLM 推理轨迹开源出来；文章属于观点论述，并非新工具或实测结果。该文在 Hacker News 获得 525 分和 126 条评论，讨论集中在蒸馏价值、公开 traces 的隐私风险，以及原始 token 级输出与摘要式轨迹之间的差别。

hackernews · davidyli · 12月21日 20:45 · [社区讨论](https://news.ycombinator.com/item?id=50997088)

**「背景」** LLM 蒸馏一般指用更强模型的输出（含逐步推理过程）来训练或微调更小的模型，因此推理轨迹本身被视为有价值的数据。专有 API 现在往往只给出摘要式说明，或以加密形式返回推理轨迹，已有研究演示了如何把捕获到的加密轨迹注入同系列中限制更少的模型来加以利用（tool-2-3）。文章作者 Jonathan Li 同时上线了 commontraces.org，用于收集可公开使用的编码智能体轨迹（tool-2-2）。

**「社区讨论」** 评论者 lxe 认为，即便是推理摘要，经过后处理后也能形成语料，帮助模型快速“抄近路”提升推理；jrflo 则质疑闭源模型展示的并非“真实”轨迹，蒸馏的优势主要来自逐 token 的输出。gekoxyz 提出，多数用户数据没有训练价值，而有价值的数据往往涉及工作或敏感信息，因而难以公开。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://x.com/jonat_li">Jonathan Li (@jonat_li) / X</a></li>
<li><a href="https://arxiv.org/pdf/2608.09867">Stealing Reasoning Traces from Proprietary LLM APIs - arXiv.org</a></li>

</ul>
</details>

**标签**: `#LLM distillation`, `#reasoning traces`, `#open data`, `#inference optimization`, `#AI privacy`

---

<a id="item-tech-news-11"></a>
### [上传智能体日志以加速开源 LLM 研究](https://commontraces.org/) ⭐️ 6.0/10

Hacker News 上出现了一个名为 commontraces.org 的众包项目，号召用户上传智能体日志（agent logs/traces），用于支持开源 LLM 研究。现有材料显示该项目仍处于早期阶段，未给出日志格式、许可条款或数据审核流程等技术细节。

hackernews · MonLiH · 12月21日 19:52 · [社区讨论](https://news.ycombinator.com/item?id=50996047)

**「背景」** Agent trace 指编码代理执行任务时产生的提示、工具调用与输出记录，这类日志通常分散在各个项目仓库中。commontraces 试图把它们集中成一个众包数据集：贡献者以 CC0（公有领域）方式上传真实的编码代理日志，之后任何个人或组织都可以下载和使用（tool-2-1）。

**「上传者面临的实际约束」** 对打算贡献或使用该数据集的人而言，规模与存储是眼前的现实问题：有评论者观察到站点当时仅 37 条 trace 就占用 109 MB，若不引入分类、打包下载（如 torrent）或类似 Hugging Face 的托管方式，数据量增长会很快变得难以管理。溯源同样构成使用门槛——评论者指出用户协议只禁止“把伪造或编造的 trace 当作真实会话呈现”，表述含糊，难以阻止模型厂商上传污染数据，因此在下游训练中依赖这批数据前需自行核验来源与许可。

**「社区讨论」** 评论者对数据质量、来源和存储扩展性提出质疑：stymaar 担心 OpenAI 和 Anthropic 可能污染数据，并认为网站用户协议约束不足；dumbmrblah 指出 37 条 trace 已达 109MB，需要分类或类似 Hugging Face 的存储方案。另有评论建议将真实轨迹随 GitHub 项目保存，或建立类似 Wikipedia 的伦理来源高质量数据集。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://commontraces.org/">commontraces : real coding- agent traces in the public domain</a></li>

</ul>
</details>

**标签**: `#LLM agents`, `#open-source LLM research`, `#training data`, `#data provenance`, `#crowdsourced datasets`

---

<a id="item-tech-news-12"></a>
### [OpenAI 称 GPT‑Ada 助物理学家推进数十年难题](https://openai.com/index/gpt-ada-physics/) ⭐️ 6.0/10

OpenAI 发布文章称，GPT‑Ada 帮助物理学家在数十年的老问题上取得了进展。但现有材料没有说明具体是哪些问题、采用了什么方法、与什么基线比较，也没有提供独立验证，因此这仍是一项厂商主张，尚不足以判断其科学分量。

hackernews · chaos\_emergent · 12月21日 13:56 · [社区讨论](https://news.ycombinator.com/item?id=50990663)

**「背景」** GPT‑Ada 是 OpenAI 新设的 Voyager 合作计划中首个提供的模型，采用邀请制，并非公开可用。此次引发讨论的工作，是物理学家在两篇预印本中描述如何借助该模型推进 M 理论中的加速宇宙建模，并更接近模拟完整的标准模型。

**「影响」** 对理论物理研究者而言，这件事的具体后果是研究结果的可复核性和共享方式被推到争议中心：据 Physics Today 报道，围绕 OpenAI 物理结果处理方式的争议促成了一封关于 AI 公司在理论高能物理中共享研究结果的公开信，并于 11 月 13 日发布；Business Insider 引述哥伦比亚大学数学家 Peter Woit 称，相关论文的发现并不成立，也未推动该领域。

**「社区讨论」** Hacker News 上有评论者请求物理学家评估这项进展的大小，并追问相比同样有人类深度参与的 Astra，这次究竟增加了什么；该评论者还指出，Woit 博客上的相关反应相当负面。另有评论者批评这类强大工具只向少数获准公司开放，而未实现民主化。上述均为评论者观点，并非对成果的独立验证。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://openai.com/index/gpt-ada-physics/">GPT-Ada helps physicists make progress on decades-old ...</a></li>
<li><a href="https://www.rdworldonline.com/openai-gpt-ada-theoretical-physics-m-theory-standard-model/">OpenAI&#x27;s GPT-Ada takes on two decades-old physics problems</a></li>
<li><a href="https://aiweekly.co/alerts/openais-gpt-ada-helps-physicists-on-decades-old-problems">OpenAI&#x27;s GPT-Ada helps physicists on decades-old problems</a></li>
<li><a href="https://physicstoday.aip.org/news/ai-capabilities-in-theoretical-physics-outpace-attempts-to-measure-them">AI capabilities in theoretical physics outpace... - Physics Today</a></li>
<li><a href="https://www.businessinsider.com/stanford-physicist-openai-astra-quantum-gravity-smart-people-say-2026-11">Stanford Physicist Uses OpenAI Astra to Probe... - Business Insider</a></li>

</ul>
</details>

**标签**: `#AI for science`, `#physics`, `#OpenAI`, `#LLM applications`, `#research claims`

---

<a id="item-tech-news-13"></a>
### [Datasette 新插件 datasette-files 支持文件存储与管理](https://simonwillison.net/2026/Dec/21/datasette-files/) ⭐️ 6.0/10

Simon Willison 在 Datasette Advent 日历第 21 天的文章中介绍了 datasette-files 插件，它为 Datasette 增加了文件存储与管理能力。该插件可将文件内容存入 BLOB 表、文件系统，或通过 datasette-files-s3 等插件存入对象存储。文件既可附加到已有数据行，也可在上传批次时为每个文件自动生成一行记录。读者可用 Datasette Lite 在浏览器中预览，预览链接固定到提交 37b8563。

rss · Simon Willison · 12月21日 20:27

**「背景」** Datasette 是一个用于浏览、查询和发布 SQLite 数据库的开源工具，插件可以为其增加核心程序原本不具备的功能。SQLite 本身支持用 BLOB 列保存二进制数据，因此 datasette-files 既能把文件内容存入数据库表，也能把内容交给文件系统或对象存储后端，同时在 Datasette 中管理文件记录。

**「影响」** 对使用 Datasette 的开发者而言，文件可以与数据库记录在同一套界面中管理，并可按部署环境选择 BLOB、本地文件系统或对象存储；若使用对象存储，则需额外安装 datasette-files-s3 插件。

**标签**: `#datasette`, `#sqlite`, `#file-storage`, `#open-source`, `#plugins`

---

<a id="item-tech-news-14"></a>
### [LiquidAI 称 DFlash2 投机解码让 LFM3 在笔记本和手机上最高提速 4.5 倍](https://huggingface.co/blog/LiquidAI/lfm3-dflash2) ⭐️ 6.0/10

LiquidAI 在 Hugging Face 博客中宣称，借助 DFlash2 投机解码草稿模型（drafter），LFM3 在笔记本电脑和手机上的推理速度最高可提升 4.5 倍。该说法针对的是消费级设备上的端侧 LLM 部署，采用的技术路线是投机解码：由较小的草稿模型提出候选 token，再由主模型验证。需要注意，这是厂商在博客中给出的“最高”倍数，并非独立复现的测量结果；在现有材料中，没有测试所用的具体机型、模型规格、批大小、上下文长度或基线配置，因此该加速比在不同场景下的适用范围尚无法核实。

rss · Hugging Face Blog · 12月21日 18:12

**「背景：投机解码与 LiquidAI 的草稿模型」** 投机解码的做法是用一个轻量草稿模型先批量生成候选 token，再由目标模型在一次前向计算中统一验证，从而把权重加载成本分摊到多个被验证的 token 上；LiquidAI 此前发布的 LFM2.5-DSpark 就是按这一思路宣称最高 3.2 倍加速。此次的 DFlash2 属于同一类草稿模型，LiquidAI 的 LFM3 Drafters 集合中列出了一个 0.3B 的 LFM3-1.7B-DFlash2 条目，即配套 1.7B 目标模型使用的小型草稿模型。推理栈一侧也已为此做准备：llama.cpp 的 b13338 构建允许 DFlash 等草稿上下文与目标上下文共享计算缓冲区，但前提是二者使用相同设备和缓冲区类型、未启用流水线并行，且从不同时计算。

**「部署影响」** 对在消费级设备上部署 LFM3-1.7B 的开发者来说，实际收益取决于是否为目标芯片匹配相应规模的 draft tree：Liquid AI 自测在 Apple M5 Max 上达到 1,353 tokens/s（3.4 倍），在三星 Galaxy S26 Ultra 上为 178 tokens/s（4.5 倍）。不过两篇官方博客对 M5 Max 的加速倍数分别写作 3.3x 与 3.4x，且都是在推荐采样设置下取得的厂商“最高”数据，落地前仍需在目标机型上自行复测。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/ggml-org/llama.cpp/releases/tag/b13338">2026-12-16 — llama.cpp b13338 shares draft and target compute buffers</a></li>
<li><a href="https://huggingface.co/collections/LiquidAI/lfm3-drafters">LFM 3 Drafters - a LiquidAI Collection</a></li>
<li><a href="https://www.pasteblog.com/b/huggingface/up-to-3-2x-faster-inference-with-lfm2-5-dspark">Up to 3.2x Faster Inference with LFM2.5-DSpark | Pasteblog</a></li>
<li><a href="https://huggingface.co/blog/LiquidAI/lfm3-dflash2">Up to 4.5x faster LFM3 on laptops and phones with DFlash2 ...</a></li>
<li><a href="https://www.liquid.ai/blog/lfm3-dflash2">LFM3-DFlash2: Hardware-Aware Draft Trees for Edge Devices</a></li>

</ul>
</details>

**标签**: `#on-device inference`, `#LLM optimization`, `#speculative decoding`, `#Liquid AI`, `#Hugging Face`

---

<a id="item-tech-news-15"></a>
### [Linux 7.4 为部分 AMD 显卡默认启用 HDMI 2.1](https://www.theverge.com/tech/1060564/linux-7-4-amd-hdmi-2-1) ⭐️ 6.0/10

Linux 7.4 内核已发布，为部分 AMD 显卡默认启用 HDMI 2.1 Fixed Rate Link（FRL）支持，使这些 GPU 能通过 HDMI 2.1 输出更高分辨率和刷新率。该支持早在 Linux 7.2 中引入，但要等 AMD 开源驱动具备 VRR 和 Auto Low Latency Mode（ALLM）后，才在 7.4 中默认开启。7.4 还新增对 ASUS Zenbook A14、Lenovo Yoga Slim 7x Gen11 和 HP EliteBook X G2q 14 AI 等 Snapdragon X2 Elite 笔记本的支持。

rss · The Verge · 12月21日 21:42

**「背景」** HDMI 2.1 的固定速率链路（FRL）是提升分辨率与刷新率所需的传输机制；据 The Verge 报道，AMD 开源 GPU 驱动对它的支持早在 Linux 7.2 中就已引入。由于该驱动随后补齐了可变刷新率（VRR）和自动低延迟模式（ALLM），Linux 7.4 才能把这部分 HDMI 2.1 支持改为默认启用。

**「影响」** 使用受支持 AMD GPU 的 Linux 用户升级到 7.4 后，无需额外开启 HDMI 2.1 FRL 即可使用更高带宽的显示模式；但报道只说明适用于“部分 AMD GPU”，未列出具体型号，升级前应核对 GPU 与显示器组合。

**标签**: `#Linux kernel`, `#AMD GPUs`, `#HDMI 2.1`, `#open-source drivers`, `#Snapdragon X2 Elite`

---

<a id="item-tech-news-16"></a>
### [Instinct 成首个接入亚马逊商品列表的第三方 AI 助手](https://www.theverge.com/tech/1060096/amazon-shopping-instinct-ai-agent-integration) ⭐️ 6.0/10

Instinct 与亚马逊达成合作，其 AI 代理可在商品推荐中包含亚马逊商品列表。The Verge 称，这使 Instinct 成为首个获得亚马逊购物整合批准的第三方个人 AI 助手；此前亚马逊以隐私和安全担忧为由，阻止了包括 Meta 的 Muse 在内的其他代理在其平台上购物。报道未披露该整合的技术方式、上线范围或商业条款，只提到 Instinct 本月早些时候推出了自有应用。

rss · The Verge · 12月21日 14:00

**「背景」** 这里的“购物集成”指第三方 AI 助手获准把亚马逊商品列表纳入其推荐结果。此前亚马逊以隐私和安全为由阻止包括 Meta 的 Muse 在内的其他 AI 代理在其平台上购物，因此这类官方准入并非默认开放。

**「影响」** 对 Instinct 用户而言，推荐结果现在可以包含亚马逊商品；对其他 AI 助手开发者而言，亚马逊的批准目前仍是例外，报道未说明申请或接入条件，因此不能据此假定可获得同等权限。

**标签**: `#AI agents`, `#Amazon`, `#e-commerce`, `#platform access`, `#third-party integrations`

---

<a id="item-tech-news-17"></a>
### [Jeff Dean、吴恩达等 75 人据报联署反对开源 AI“实名制”](https://www.infoq.cn/article/rWxbbIqlkz0vbFX2DBj5?utm_source=rss&amp;utm_medium=article) ⭐️ 6.0/10

InfoQ 于 2026 年 12 月 21 日发布的一篇文章标题称，Jeff Dean、吴恩达与另外 75 人联署，反对针对开源人工智能的“实名制”要求，标题还将这一主张与“奥特曼和 Dario 手里的 AI 更危险”的对比论点并列。该条目仅提供标题与原文链接，未附正文，因此联署的具体人数与名单、所要反对的政策文本、提出该要求的机构、递交对象及时间均无法从现有材料核实。标题中“实名制”的确切含义——是指开源模型发布者或下载者的身份登记，还是其他合规义务——同样缺少原文依据。上述内容应视为报道标题所呈现的主张，而非已确认的政策事实或已完成的规则变更。

rss · InfoQ 中文 · 12月21日 17:42

**「背景」** 这场争议围绕一项名为 TRACE 的提案展开：据现有报道，它拟对 Hugging Face 等平台上的高能力开源模型实施类似金融业 KYC 的实名审核，并对违规者处以高额罚款。包括 Jeff Dean、吴恩达、Yann LeCun 和 Hugging Face CEO Clem Delangue 在内的 75 位行业人士已联名签署公开信反对该提案。12 月 16 日的 Horizon 日报曾报道，同一基金会发起的是呼吁美国国会保护开源与开放权重 AI 的倡导活动，当时并无可核实的法案文本或已落地规则；因此当前仍应把 TRACE 视为提案和政策争论，而非已生效要求。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://radar.suversal.com/event/e073f6c537982">Jeff Dean等75位AI大佬联名反对开源模型“实名制”新规 · AI·RADAR</a></li>
<li><a href="https://openintelligence.foundation/protect-open-models/">2026-12-16 — 呼吁美国国会保护开源与开放权重 AI</a></li>

</ul>
</details>

**标签**: `#open-source AI`, `#AI regulation`, `#AI safety`, `#policy debate`, `#industry letter`

---

<a id="item-tech-news-18"></a>
### [微软全球云故障后启动 Code Red，内部协作受关注](https://www.infoq.cn/article/pXFL55BWgN5GlGkTxCt1?utm_source=rss&amp;utm_medium=article) ⭐️ 6.0/10

InfoQ 一篇仅提供标题与链接的文章称，微软在一次全球云故障后审视内部工程协作，并紧急启动名为“Code Red”的响应；标题还提到 11 个 Teams 会话和 1.1 万条消息。由于所给内容没有正文，故障范围、技术根因、这些会话与消息的具体含义以及 Code Red 的实际措施均无法核实。上述说法应视为文章标题中的待证实信息，而非已确认的微软声明或独立调查结果。

rss · InfoQ 中文 · 12月21日 15:00

**「背景：Code Red 整改的由来」** 据 Gulf Business 报道，微软是在 11 月 Microsoft 365 全球故障后启动内部“Code Red”计划的，重点是提升服务韧性并加快事件恢复。另一篇报道称，该计划把网关分区和“1 小时内完成全球修复”列为整改方向，并提到 7 月一次 OS 锁竞争故障曾因 11 个分散的 Teams 战情室而拖慢恢复。上述外部报道未说明本次全球故障的技术根因。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://gulfbusiness.com/en/2026/tech/microsoft-launches-code-red-overhaul-after-global-microsoft-365-outage/">Microsoft launches “ Code Red ” overhaul after global Microsoft 365...</a></li>
<li><a href="https://newsandnext.com/en/tech/news/microsoft-declares-code-red-after-24-hour-m365-outage-24acd949/">Microsoft Declares Code Red Overhaul Following Nov 12 M365 Outage</a></li>

</ul>
</details>

**标签**: `#Microsoft`, `#cloud outage`, `#incident response`, `#engineering collaboration`, `#reliability`

---
{% endraw %}
