---
layout: post
title: "ziancube news daily · 2026-12-18 (EN)"
date: 2026-12-18
lang: en
---

{% raw %}
> From 113 items, 18 important content pieces were selected

---

**Technology News**
1. [Mistral releases Mistral 5 Nano and Flash models](#item-tech-news-1) ⭐️ 8.0/10
2. [Anthropic&\#x27;s Claude Conjectures presents AI hypotheses with lab grants](#item-tech-news-2) ⭐️ 8.0/10
3. [Keycloak authentication bypass and account-takeover vulnerability discussed](#item-tech-news-3) ⭐️ 8.0/10
4. [uv 0.14.0 enables content-addressed caching by default](#item-tech-news-4) ⭐️ 7.0/10
5. [BX3D is a readable 3D engine for the NES](#item-tech-news-5) ⭐️ 7.0/10
6. [Canada passes Bill C-22; OpenMedia calls it a generational mistake](#item-tech-news-6) ⭐️ 7.0/10
7. [Project reconstructs shredded Epstein investigation documents, prompting redaction warnings](#item-tech-news-7) ⭐️ 7.0/10
8. [Magnolia offers a free post-quantum CA in Europe](#item-tech-news-8) ⭐️ 7.0/10
9. [Reported 1Password autofill flaw leaks names, emails and partial card numbers](#item-tech-news-9) ⭐️ 7.0/10
10. [Google Announces EmbeddingGemma for Biomedical Multimodal Search](#item-tech-news-10) ⭐️ 7.0/10
11. [Python blog post takes up a stable ABI for free-threaded builds](#item-tech-news-11) ⭐️ 7.0/10
12. [EU Commission fines TikTok €1.91 billion under DSA over addictive design](#item-tech-news-12) ⭐️ 7.0/10
13. [llama.cpp b13435 adds --moe-cache-fit for automatic MoE cache setup](#item-tech-news-13) ⭐️ 6.0/10
14. [llama.cpp b13415 reworks automatic quantization type allocation](#item-tech-news-14) ⭐️ 6.0/10
15. [Datasette Paper adds collaborative Markdown docs with embedded tables](#item-tech-news-15) ⭐️ 6.0/10
16. [vLLM adds segmentation and text-free pointing for Molmo 3](#item-tech-news-16) ⭐️ 6.0/10
17. [Meta&\#x27;s Louisiana AI data center tests Congress&\#x27; new permitting law](#item-tech-news-17) ⭐️ 6.0/10
18. [Viral clips claim GPT-6.3 Astra can extract private data from images](#item-tech-news-18) ⭐️ 6.0/10

---

## Technology News

<a id="item-tech-news-1"></a>
### [Mistral releases Mistral 5 Nano and Flash models](https://mistral.ai/news/mistral-5/) ⭐️ 8.0/10

Mistral published Mistral 5 Nano and Flash, a small and a fast model in a new Mistral 5 generation; the announcement page was not retrievable in the supplied material, so the concrete figures below come from commenters&\#x27; testing rather than from Mistral&\#x27;s own published claims. Commenters report that Nano scores 64 on Artificial Analysis&\#x27; cyber index — level with a competing model — while still running at 5- or 6-bit quantization on single devices such as an Nvidia DGX Spark or AMD Strix Halo. One commenter running a data-analytics evaluation says Flash answered 41 of 43 questions correctly, placing it on that evaluator&\#x27;s Pareto frontier for its price class and marginally ahead of Haiku 5.5, DeepSeek V4.1 Flash and Muse Ember 1.1. The same discussion cautions that efficiency gains have not closed the gap to the frontier: per Artificial Analysis, GPT-6.2-sol needs roughly 65% fewer output tokens, and despite charging 16.7 times as much per output token costs only about 22% more per benchmark at maximum reasoning effort.

hackernews · terramex · Dec 17, 18:33 · [Discussion](https://news.ycombinator.com/item?id=50940325)

**「Background」** Mistral 5 Nano and Flash are the cost- and speed-oriented models in Mistral&\#x27;s new Mistral 5 line; commenters describe Nano as cheap and fast enough for always-on security scanning and per-commit auditing, and locally runnable on hardware such as a DGX Spark or Strix Halo. The release is being read against Mistral&\#x27;s previous generation: one commenter rated Mistral Large 4 a &quot;C&quot; performer and said Mistral had been lagging, while calling Mistral 5 a significant parameter-efficiency improvement that is closer to, but still short of, the Pareto frontier.

**「Self-hosting option with a licence caveat」** Because Mistral is releasing both models as open-weight previews rather than API-only services, teams with data-residency or on-premises constraints can evaluate them in-house instead of routing work through a hosted endpoint. Artificial Analysis puts Mistral 5 Flash \(max\) at 40 on its Intelligence Index and Nano \(max\) at 36, with Flash 14 points above Mistral Large 4 and the highest score for an open-weights model developed outside China — but adoption still depends on whether the &quot;flexible&quot; preview licence terms suit the intended deployment.

**「Community discussion」** Commenters broadly agree the release is a large step up from earlier Mistral generations — one evaluator graded Mistral Large 4 a &quot;C&quot; — and several describe a genuine breakthrough in parameter efficiency, but they split on how close that puts Mistral to the frontier, with one calling the models &quot;still quite far from the Pareto frontier&quot; and another finding Flash only &quot;marginally better&quot; than same-price rivals. Another commenter welcomes Nano&\#x27;s benchmark scores for cheap always-on security scanning while warning that it &quot;hopefully&quot; reflects real-world use rather than benchmark-specific tuning.

<details><summary>References</summary>
<ul>
<li><a href="https://artificialanalysis.ai/articles/mistral-5-flash-and-nano">Mistral 5 Flash scores 40 on the Intelligence Index, the ...</a></li>
<li><a href="https://mistral.ai/news/mistral-5/">Mistral 5. Nano and Flash</a></li>

</ul>
</details>

**Tags**: `#Mistral`, `#LLM releases`, `#model efficiency`, `#benchmarks`, `#AI industry`

---

<a id="item-tech-news-2"></a>
### [Anthropic&\#x27;s Claude Conjectures presents AI hypotheses with lab grants](https://www.anthropic.com/conjectures) ⭐️ 8.0/10

Anthropic published &quot;Claude Conjectures,&quot; a page presenting Claude-generated biological hypotheses as research leads that scientists could pursue experimentally, which the company frames as evidence that AI can produce ideas worth working on. According to commenters describing the program, each conjecture carries an award of $120,000 in cash plus $100,000 in Claude credits, part of what they describe as roughly $100 million directed at academic groups able to test the ideas in a lab. The linked page itself was not available in the supplied material, so the program terms and any claims about the conjectures&\#x27; quality rest on readers&\#x27; descriptions and the company&\#x27;s own presentation rather than independent verification. No experimentally confirmed results from the conjectures were described.

hackernews · acossta · Dec 17, 17:05 · [Discussion](https://news.ycombinator.com/item?id=50938868)

**「Background」** Anthropic’s Claude Conjectures is structured as a grant program for pursuing Claude-generated biological hypotheses: accepted projects receive an initial $120,000 in cash—including up to $20,000 for indirect costs—plus $100,000 in Claude credits per conjecture. Anthropic has paired the conjectures catalog with $100 million in grants, with reviews beginning the first week of January, according to AI Weekly.

**「Budget constraint for funded labs」** For a lab that picks up one of the conjectures, the binding constraint is how the award is composed: the terms quoted in the discussion give $120,000 in cash plus $100,000 in Claude credits per conjecture, as part of the up to $100 million Anthropic says it will put toward the catalog. The credits are only redeemable as Claude usage, so reagent, equipment, and bench-labor costs have to come out of the cash share — a mismatch commenters with wet-lab experience said would strain real experimental budgets. Groups already running inference on other model providers would also need to move that work onto Anthropic&\#x27;s platform to get any value from the credit portion.

**「Community Discussion」** rbartelme, describing a career split between bench and computational work, argued the per-conjecture award is far too small for real wet-lab work because consumable costs dwarf what $120,000 buys. skybrian noted that data centers cannot run biology experiments, so any progress depends on partner organizations or automated labs outside Anthropic, while 6thbit questioned the incentive structure, suggesting funded academic validation could end up legitimizing the company&\#x27;s models.

<details><summary>References</summary>
<ul>
<li>Introducing Claude Conjectures \ Anthropic</li>
<li>About Claude Conjectures</li>
<li>Anthropic Pairs Claude Conjectures Catalog With $100M in Grants | AI Weekly</li>
<li><a href="https://www.anthropic.com/conjectures">Introducing Claude Conjectures \ Anthropic</a></li>
<li><a href="https://www.nature.com/articles/d41586-026-04156-y">Anthropic releases hundreds of AI biology ‘conjectures’ — and ...</a></li>

</ul>
</details>

**Tags**: `#AI for science`, `#LLM research`, `#scientific discovery`, `#Anthropic`, `#AI-generated hypotheses`

---

<a id="item-tech-news-3"></a>
### [Keycloak authentication bypass and account-takeover vulnerability discussed](https://nvd.nist.gov/vuln/detail/cve-2026-127227) ⭐️ 8.0/10

A Keycloak authentication bypass and account-takeover flaw has surfaced in a security advisory, putting administrators of the open-source identity provider on notice. The supplied advisory material is truncated and does not provide affected versions, a fixed release, or exploitation status, so the full impact and patch path cannot be independently verified.

hackernews · mahmoudimus · Dec 17, 20:44 · [Discussion](https://news.ycombinator.com/item?id=50942394)

**「Background」** Identity brokering is Keycloak&\#x27;s feature for letting a user authenticate through an external identity provider and then linking that external login to a local Keycloak account. After the external provider responds, Keycloak runs a post-broker login step to finish the flow. Red Hat&\#x27;s CVE entry describes CVE-2026-127227 as account takeover caused by a reusable completion state in that step, classified as CWE-841 \(improper enforcement of behavioral workflow\).

**「Impact」** Organizations that delegate application login to Keycloak should identify externally reachable instances and restrict or monitor them until a fixed release is confirmed; the supplied excerpt gives no affected version range or patch level to guide that work.

**「Community discussion」** One commenter argued the likely root cause is Keycloak setting a free-form authNotes flag on a mutable session object after a successful external IdP response, and another reported that upgrading from a very old version can stall while adding an index to a large EVENT\_ENTITY table unless that table is truncated or given a sensible expiration first. A longtime user said Keycloak&\#x27;s large feature set creates a broad attack surface and makes repeated security issues harder to sell, while a separate commenter described it as apparently allowing user switching and said it seems to affect passkey and federated-login deployments.

<details><summary>References</summary>
<ul>
<li><a href="https://access.redhat.com/security/cve/cve-2026-127227">CVE - 2026 - 127227 - Red Hat Customer Portal</a></li>

</ul>
</details>

**Tags**: `#Keycloak`, `#security vulnerability`, `#authentication bypass`, `#account takeover`, `#open source identity`

---

<a id="item-tech-news-4"></a>
### [uv 0.14.0 enables content-addressed caching by default](https://github.com/astral-sh/uv/releases/tag/0.14.0) ⭐️ 7.0/10

uv 0.14.0, released on December 17, 2026, turns on content-addressed caching by default, storing a single copy of a wheel based on its contents instead of separate copies per index and sharing identical files via hardlinks where supported. The release notes say this stabilizes the content-addressed-cache preview and can significantly reduce disk usage at scale; existing cache entries are reused, and sharing the cache with older uv versions remains supported. The release also makes macOS and Windows use the system certificate store by default, enforces index-advertised download sizes as upper limits, and applies build-policy environment variables to uv pip. Many changes are marked breaking, though the notes say most users should be able to upgrade without changes.

github · astral-releases-bot\[bot\] · Dec 17, 22:59

**「Context」** uv is Astral&\#x27;s Python package and project manager, which until now kept separate cache copies of the same wheel when it was installed from different indexes, and validated downloads against a bundled copy of Mozilla&\#x27;s root certificates on every platform. The content-addressed cache arrives as the stabilization of an existing preview feature rather than a new mechanism, and the release notes describe the system-certificate default as a change on macOS and Windows only, with Linux still on bundled roots. The notes also frame this version against uv 0.13.0, released in October, as an accumulation of correctness, security, and reproducibility fixes rather than a single redesign.

**「Impact」** On macOS and Windows, TLS now follows the operating system certificate store, so organizations with a proxy root certificate installed systemwide may no longer need --system-certs; however, HTTPS requests can fail if the system does not trust a root that uv&\#x27;s bundled store did, and users can restore the previous behavior with --tls-ca-store bundled or UV\_TLS\_CA\_STORE=bundled.

**Tags**: `#Python packaging`, `#uv`, `#package management`, `#caching`, `#release notes`

---

<a id="item-tech-news-5"></a>
### [BX3D is a readable 3D engine for the NES](https://www.bxfoundry.com/bx3d/) ⭐️ 7.0/10

BX3D is a 3D engine targeting the Nintendo Entertainment System, presented at bxfoundry.com and circulated via an X post. The supplied material is a project link and an X post, not a technical write-up: it does not specify binary size, cartridge or mapper requirements, frame rate, or distribution terms. Its notable quality, singled out by commenters, is that the 3D rendering remains legible on the NES rather than becoming a heavily dithered, hard-to-parse image.

hackernews · npongratz · Dec 17, 14:05 · [Discussion](https://news.ycombinator.com/item?id=50935913)

**「Background」** The NES is an 8-bit console with no 3D acceleration, so three-dimensional scenes have to be encoded and drawn in software under tight memory and processing limits. BX3D is an experimental 3D scene codec from BX Foundry, developed by Benji Edwards, that runs on original NES hardware rather than relying on an emulator or enhancement chip.

**「Impact」** For NES homebrew developers, BX3D is relevant as an example of prioritizing readability: commenters contrast it with old-hardware 3D efforts that become visually incomprehensible as dithering increases and frame rates fall. Anyone considering it for a game would still need cartridge size, mapper, and performance details that the supplied material does not provide.

**「Community discussion」** Commenters praised BX3D&\#x27;s rendering as unusually easy to interpret compared with other 3D experiments on old hardware, with one calling it &quot;elegant, attractive and impressive.&quot; Others compared it to Rare&\#x27;s Project Dream before it moved from the SNES to the N64 and to Atari 800 3D games such as The Eidolon, and asked whether it pre-renders terrain and overlays sprites and how large the binary is.

<details><summary>References</summary>
<ul>
<li><a href="https://bxfoundry.com/bx3d/">BX 3 D Engine for NES</a></li>
<li><a href="https://www.youtube.com/watch?v=rXXQLmNYgbA">BX 3 D Engine Prototype Makes Interactive 3 D Games... - YouTube</a></li>

</ul>
</details>

**Tags**: `#NES`, `#3D rendering`, `#retro game development`, `#game engine`

---

<a id="item-tech-news-6"></a>
### [Canada passes Bill C-22; OpenMedia calls it a generational mistake](https://openmedia.org/press/item/bill-c-22s-passage-is-a-generational-mistake) ⭐️ 7.0/10

Canada has passed Bill C-22, and the advocacy group OpenMedia is calling the passage a &quot;generational mistake&quot; for privacy and digital rights. The press release frames the law as a major setback but does not lay out the statutory text or the specific powers it grants, linking instead to external analysis and related discussion. Commenters in the supplied thread also warn that Bill C-34, a separate proposal, could affect online privacy and AI systems, though those claims are not detailed in the source.

hackernews · laurex · Dec 17, 14:24 · [Discussion](https://news.ycombinator.com/item?id=50936183)

**「Background」** Bill C-22 is known as the Lawful Access Act and allows Canadian authorities to compel electronic service providers to modify their systems to help police and intelligence agencies intercept communications. After passage, the government is to develop regulations detailing what &quot;core providers,&quot; such as internet service providers, must do to facilitate law-enforcement access to user data. The minister signaled that the bill does not fully meet law enforcement&\#x27;s needs and that, &quot;as is,&quot; it does not breach encryption, leaving open the possibility of further lawful-access measures.

**「Impact」** The practical effect for Canadian privacy and security developers is that they now need to assess Bill C-22&\#x27;s lawful-access obligations against their encryption and data-retention practices, but the supplied release gives no implementation timeline or specific duties, so that assessment cannot be completed from this item alone.

**「Community Discussion」** Commenters split between organizing against the law and demanding a sober, text-based analysis: one cites the U.S. Communications Decency Act as precedent for building a digital-rights movement, while another says the thread is long on allegations and short on specific statutory provisions. Others flag Bill C-34&\#x27;s safety-reporting and retention requirements as a separate threat to zero-data-retention AI services in Canada, a claim the supplied source does not substantiate.

<details><summary>References</summary>
<ul>
<li><a href="https://www.michaelgeist.ca/2026/12/lawful-access-vs-cyber-security-how-bill-c-22-creates-the-data-target-the-governments-own-threat-assessment-warns-about/">Lawful Access vs. Cyber Security: How Bill C - 22 ... - Michael Geist</a></li>
<li><a href="https://progresschamber.org/news/bill-c-22-clears-final-legislative-hurdle/">Bill C - 22 Clears Final Legislative Hurdle - Chamber of Progress</a></li>
<li><a href="https://www.techradar.com/vpn/vpn-privacy-security/meta-warns-it-may-pull-encrypted-services-from-canada-over-controversial-bill-c-22">Meta warns it may pull encrypted services from Canada ... | TechRadar</a></li>

</ul>
</details>

**Tags**: `#privacy`, `#surveillance`, `#encryption`, `#Canada`, `#AI regulation`

---

<a id="item-tech-news-7"></a>
### [Project reconstructs shredded Epstein investigation documents, prompting redaction warnings](https://thijs.net/posts/epstein-files-unshredded) ⭐️ 7.0/10

Thijs published &quot;Unshredding the Epstein Files,&quot; a project that reconstructs shredded documents from the Epstein investigation and is linked from Jmail&\#x27;s jshred page. A Jmail developer says the FBI found shredded material on Epstein&\#x27;s private island two days after his death and that the DOJ released 109 pages of photographs of the individual pieces; the available material credits the reconstruction work to Thijs but does not describe the reassembly method. The project is drawing technical attention to forensic document recovery and to how redactions are applied, with commenters warning that blurred text can be recoverable and urging opaque redaction.

hackernews · dvrp · Dec 17, 04:44 · [Discussion](https://news.ycombinator.com/item?id=50930817)

**「Background」** JMail is a searchable archive of Epstein investigation material, including emails released by Congress, and JShred is the reconstruction project posted to it. The input was 109 pages of scans of shredded paper from the Epstein files, which the FBI had tried to recover; according to the project summary, those scans contain 2,735 fragments in 286 groups, most of them just a few strips from one corner of a page.

**「Redaction guidance」** For anyone publishing scans or photos of sensitive documents, the practical consequence is that Gaussian blur and pixelation are not secure redaction methods: both retain information derived from the original text, and improved reconstruction pipelines make recovery more plausible. A commenter on the project recommended opaque redaction instead, which aligns with the cited guidance to mask or omit sensitive text rather than soften it.

**「Community discussion」** Commenters raised a concrete redaction concern: Gaussian blur is recoverable and should be replaced with opaque redaction, one wrote. Another asked the project team to explain the caption on photo 109/182, calling it negligent given the image; the supplied thread does not include a response.

<details><summary>References</summary>
<ul>
<li><a href="https://jmail.world/">Jmail — Jeffrey Epstein &#x27;s Emails</a></li>
<li><a href="https://gizmodo.com/online-sleuth-starts-reconstructing-shredded-epstein-files-with-chatgpt-6-3-astra-2000853796">AI Is Reassembling Shredded Documents From the Epstein Files</a></li>
<li><a href="https://thijs.net/posts/epstein-files-unshredded">Unshredding the Epstein Files - Thijs &#x27;s Portfolio</a></li>
<li><a href="https://blurr.ing/how-to-redact-a-screenshot/">How to Redact a Screenshot Safely · Blurr . ing</a></li>
<li><a href="https://www.blurimageonline.com/blog/pixelate-image-online-guide">Pixelate Image Online: When to Use Pixelation... - Blur Image Online</a></li>
<li><a href="https://www.researchgate.net/figure/Example-of-Gaussian-blurred-text-with-blur-radii-from-top-to-bottom-of-0p-15p-30p_fig5_305423573">Fig. 15. Example of Gaussian - blurred text with blur radii (from top to...</a></li>

</ul>
</details>

**Tags**: `#document-reconstruction`, `#computer-vision`, `#forensics`, `#privacy`, `#redaction`

---

<a id="item-tech-news-8"></a>
### [Magnolia offers a free post-quantum CA in Europe](https://blog.magnolia-ca.eu/hello/) ⭐️ 7.0/10

Magnolia has launched as a free post-quantum certificate authority operated in Europe. The available information suggests it may use Merkle Tree Certificates and ML-DSA, but does not show that it is already issuing publicly trusted certificates or name the algorithms it uses in production. Adoption will depend on client and server support and root-store inclusion, which remain open questions.

hackernews · Lobsters · Dec 17, 20:30 · [Discussion](https://news.ycombinator.com/item?id=50942178)

**「Prior context」** Post-quantum signatures such as ML-DSA are much larger than classical ones, and reporting on Cloudflare&\#x27;s PQ CA plans notes that swapping to them wholesale would add kilobytes to every connection — the overhead that Merkle Tree Certificates, the approach discussed around Magnolia, are meant to avoid. Magnolia is not first to the idea: Let&\#x27;s Encrypt has published its plan to issue free, ACME-automated post-quantum certificates, and Cloudflare said it would become a post-quantum CA issuing free Merkle Tree Certificates from Q1 2027 after acquiring GlobalSign root key material. Cloudflare has also noted that unless an operator controls both ends, post-quantum deployment means serving a PQ certificate alongside a traditional one for clients that lack support.

**「Impact」** For TLS operators, Magnolia is a compatibility test target before it is a production dependency: post-quantum certificates require clients to generate, present, and store ML-DSA keys, and Chrome&\#x27;s root program has only a draft policy for a separate MTC-only root store. Teams should validate Magnolia against their TLS stacks and certificate-automation workflows in staging, since broad trust-store acceptance is not yet established.

**「Community discussion」** Commenters welcomed the team&\#x27;s expertise and shared introductory material on Merkle Tree Certificates, while one asked whether a new CA can gain client, server, and root-store support faster than an established CA such as Let&\#x27;s Encrypt could add MTCs, and whether it competes with Let&\#x27;s Encrypt for funding. A TLS automation operator said real MTC and ML-DSA certificates are needed for testing, especially for firewall, load-balancer, and other non-webserver workloads, while another commenter cautioned that &quot;post-quantum&quot; means no publicly disclosed attack rather than a proof of quantum resistance.

<details><summary>References</summary>
<ul>
<li><a href="https://letsencrypt.org/2026/06/03/pq-certs">A Post - Quantum Future for Let&#x27;s Encrypt - Let&#x27;s Encrypt</a></li>
<li><a href="https://hwbusters.com/news/cloudflare-becomes-a-post-quantum-certificate-authority-betting-on-merkle-tree-certificates-to-keep-tls-lean/">Cloudflare Becomes a Post - Quantum Certificate Authority , Betting...</a></li>
<li><a href="https://blog.cloudflare.com/pq-2024/">The state of the post - quantum Internet | Cloudflare Blog</a></li>
<li>Merkle Tree Certificates: How Post-Quantum TLS Will Work</li>
<li>Post-Quantum Certificates for Public TLS Are Three Proposals That Disagree - Merkle Tree Certificates, Pure ML-DSA Chains, Composite Signatures, and Where AWS Fits | hidekazu-konishi.com</li>

</ul>
</details>

**Tags**: `#post-quantum cryptography`, `#certificate authorities`, `#TLS`, `#Merkle Tree Certificates`, `#PKI`

---

<a id="item-tech-news-9"></a>
### [Reported 1Password autofill flaw leaks names, emails and partial card numbers](https://www.terra.security/blog/1leak-1password-autofill-leak) ⭐️ 7.0/10

Terra Security reported that 1Password&\#x27;s autofill could leak a user&\#x27;s name, email address and partial card numbers. The supplied material does not specify affected 1Password versions, browser scope or whether a fix has shipped; a commenter noted that the report&\#x27;s demo page says its checks run only in Chromium browsers. Because only the title and comment excerpts were available, the underlying vulnerability writeup could not be independently verified.

hackernews · mkmk · Dec 17, 17:43 · [Discussion](https://news.ycombinator.com/item?id=50939439)

**「Background」** Password managers implement autofill through a browser extension that matches saved logins, identities, and payment cards to fields on the current page; the vault must be unlocked for that data to be available. Because the extension shares a browser with untrusted page scripts, the isolation between the autofill UI and the page is the relevant security boundary, and Terra Security&\#x27;s report describes a failure of that boundary while the vault was unlocked.

**「Residual email exposure」** 1Password fixed the partial card-number leak in version 8.12.48.25 and the name leak in 8.12.50.20, but email addresses still leak under default settings. Users relying on the extension should update to those versions and treat the remaining email exposure as unresolved rather than assuming a version bump closes the issue.

**「Community discussion」** Commenters split between treating the leak as a 1Password-specific bug and as a symptom of browser-extension architecture: some urged native autofill over injecting a password manager into the browser sandbox, while another said the failure is in the browser security model. One commenter said 1Password moved the full password manager into the extension after Manifest V2 deprecation, and another argued that phishing and weak or reused passwords remain the bigger practical risk.

<details><summary>References</summary>
<ul>
<li><a href="https://www.terra.security/blog/1leak-1password-autofill-leak">1 Password Autofill Leaked Name , Email &amp; Card Digits</a></li>
<li><a href="https://www.terra.security/blog/1leak-1password-autofill-leak">1 Password Autofill Leaked Name, Email &amp; Card Digits</a></li>

</ul>
</details>

**Tags**: `#security`, `#password-managers`, `#1Password`, `#browser-extensions`, `#autofill`

---

<a id="item-tech-news-10"></a>
### [Google Announces EmbeddingGemma for Biomedical Multimodal Search](https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/) ⭐️ 7.0/10

Google announced EmbeddingGemma for biomedicine, a specialized embedding model intended for biomedical search and classification. The announcement says it supports private, multimodal work across text, images, and single-cell data. The supplied excerpt does not include model sizes, benchmarks, licensing terms, or release and availability details, so the performance and privacy benefits are vendor-stated and not independently verified.

rss · Google AI Blog · Dec 17, 17:00

**「Background」** Embedding models convert inputs into vectors so a system can retrieve or classify them by similarity; EmbeddingGemma is Google&\#x27;s open family of such models, and this release is a domain-specific version aimed at clinical text, medical images and single-cell data rather than general web text. The accompanying model card and Hugging Face listing describe a 0.7B-parameter feature-extraction model evaluated on 10 clinical and multimodal retrieval-augmented-generation benchmarks, six human and three out-of-distribution mouse single-cell tasks, and biomedical text tasks. An excerpt of the announcement says retrieval with EmbeddingGemma for Biomedicine improved MedGemma across all 10 of those RAG benchmarks, though the supplied snippet does not state the size of the gains.

**「Impact」** Teams choosing biomedical embedding models now have a new baseline to test: Google reports that EmbeddingGemma for Biomedicine wins 32 of 33 primary biomedical benchmarks and beats MedSigLIP on 26 of 27 medical imaging and clinical text benchmarks. Because those comparisons are vendor-reported, developers should validate the model on their own text, image, and single-cell workloads before replacing existing specialist models.

<details><summary>References</summary>
<ul>
<li>Introducing EmbeddingGemma for Biomedicine</li>
<li>EmbeddingGemma for Biomedicine model card | Health AI Developer Foundations | Google for Developers</li>
<li>google/embeddinggemma-biomed · Hugging Face</li>
<li>Introducing EmbeddingGemma for Biomedicine</li>
<li>EmbeddingGemma for Biomedicine model card | Health AI Developer Foundations | Google for Developers</li>
<li>Google says EmbeddingGemma for Biomedicine beats MedSigLIP on 26 of 27 benchmarks</li>

</ul>
</details>

**Tags**: `#AI`, `#machine learning`, `#embeddings`, `#biomedicine`, `#multimodal search`

---

<a id="item-tech-news-11"></a>
### [Python blog post takes up a stable ABI for free-threaded builds](https://blog.python.org/2026/12/abi3t/) ⭐️ 7.0/10

The official Python blog published a post titled &quot;Stable ABI for Free-Threaded Builds&quot; on December 17, 2026, addressing ABI stability for the free-threaded CPython build variant — the configuration that removes the global interpreter lock. The syndicated item contains only a link to a Lobste.rs comment thread, so the post&\#x27;s technical scope, the ABI tag or naming involved, the Python versions covered, and whether this is a shipped capability, a proposal, or a status report could not be verified. The supplied material also does not establish how existing limited-API \(abi3\) extensions would be affected or what conditions would apply to binary wheels targeting free-threaded interpreters.

rss · Lobsters · Dec 17, 17:13

**「What abi3 covers today」** CPython&\#x27;s existing stable ABI, abi3, lets a C extension compiled once against an older release keep loading on later versions — an extension built for Python 3.12&\#x27;s stable ABI is meant to work on 3.13, 3.14, 3.15 and beyond — but that promise was written for the default, GIL-enabled build, and extensions using it must stick to APIs CPython can guarantee long-term. PEP 803 proposes a parallel &quot;abi3t&quot; stable ABI defined specifically for free-threaded builds: it would be deliberately incompatible with abi3, aim at free-threaded CPython 3.14 and above, and, per the PEP&\#x27;s outline, require no code changes for extensions to target it while adding runtime ABI checks and distinct abi3t wheel/filename tags so the two build flavors do not load each other&\#x27;s binaries.

<details><summary>References</summary>
<ul>
<li><a href="https://peps.python.org/pep-0803/">PEP 803 – “ abi 3 t ”: Stable ABI for Free - Threaded ... | peps. python .org</a></li>
<li><a href="https://blog.python.org/2026/12/abi3t/">Stable ABI for Free - Threaded Builds | Python Insider</a></li>
<li><a href="https://peps.pythonlang.net/pep-0803/">PEP 803 – Stable ABI for Free-Threaded Builds | peps.python.org</a></li>

</ul>
</details>

**Tags**: `#Python`, `#CPython`, `#free-threading`, `#stable ABI`, `#C extensions`

---

<a id="item-tech-news-12"></a>
### [EU Commission fines TikTok €1.91 billion under DSA over addictive design](https://digital-strategy.ec.europa.eu/en/news/commission-fines-tiktok-eur191-billion-breaching-digital-services-act?hl=zh-CN) ⭐️ 7.0/10

The European Commission fined TikTok €1.91 billion under the Digital Services Act on December 17, the largest penalty since the law took effect, according to a brief aggregator report of the announcement. The Commission found that infinite scroll, autoplay and personalized recommendations amounted to &quot;addictive design&quot; posing serious risks to users&\#x27; physical and mental health, especially minors&\#x27;, and that TikTok had not taken sufficient mitigating measures. TikTok must submit a remediation plan by the end of May 2027 covering steps such as disabling addictive features and adding rest reminders. TikTok rejected the decision as politically motivated rather than evidence-based and said it will appeal to the EU courts; the account available here is headline-level and the underlying decision text was not independently reviewed.

telegram · zaihuapd · Dec 17, 14:32

**「The DSA context」** The Digital Services Act is the EU law under which the Commission required TikTok to mitigate risks from its design and recommendation systems. Euronews characterized the €1.91 billion penalty as the largest ever imposed on a tech company under the EU&\#x27;s digital rules, and the Commission&\#x27;s announcement says the case concerns harm to minors and vulnerable adults.

**「Impact」** The order targets TikTok&\#x27;s core engagement mechanics in the EU — infinite scroll, autoplay and personalized recommendations — and ties their possible removal to a compliance deadline of May 2027, so TikTok&\#x27;s EU product design and its appeal timeline are now directly linked. Because the decision treats those recommendation and engagement features as a regulated risk rather than a product choice, other large platforms designing similar systems face a concrete DSA enforcement precedent, though the appealed outcome remains contested.

<details><summary>References</summary>
<ul>
<li><a href="https://digital-strategy.ec.europa.eu/en/news/commission-fines-tiktok-eur191-billion-breaching-digital-services-act">Commission fines TikTok €1.91 billion for breaching the ...</a></li>
<li><a href="https://www.euronews.com/2026/12/17/eu-fines-tiktok-191-billion-and-orders-overhaul-of-addictive-features">EU fines TikTok €1.91 billion and orders overhaul of ...</a></li>

</ul>
</details>

**Tags**: `#platform regulation`, `#Digital Services Act`, `#TikTok`, `#algorithmic recommendation`, `#minor safety`

---

<a id="item-tech-news-13"></a>
### [llama.cpp b13435 adds --moe-cache-fit for automatic MoE cache setup](https://github.com/ggml-org/llama.cpp/releases/tag/b13435) ⭐️ 6.0/10

llama.cpp build b13435 adds a --moe-cache-fit option that fills in unset MoE cache and load/offload arguments — the experts kept on CPU, --moe-cache-mib, --load-mode, --threads, --threads-batch and --ubatch-size — using a no-allocation memory measurement, free device memory after the --fit-target margin, available RAM with cgroup limits, CPU count and device type. The option logs the selected values with an equivalent command line, documents its rules in docs/moe-cache.md, and leaves --moe-cache-cpu-share at 0 unless the user supplies it. This build also fixes shared compute-buffer accounting for draft/MTP contexts, context-size estimation with multiple sequences, and device splitting under --tensor-split. The release notes describe the selection rules but provide no benchmark results for the resulting configurations.

github · github-actions\[bot\] · Dec 17, 19:03

**「Prior context」** llama.cpp&\#x27;s MoE support can keep expert tensors in a CPU-side cache or offload rather than fully resident on the GPU, so the accuracy of its memory estimates determines which settings fit on a machine. Horizon&\#x27;s December 16 digest reported that build b13338 added scheduler-level sharing of a draft model&\#x27;s compute buffers with its target context; b13435&\#x27;s --moe-cache-fit must count such shared buffers once, and its release notes describe fixes to those estimates when a draft context is not actually paired with its target.

**「Impact」** For local MoE users, --moe-cache-fit can replace hand-picked cache and threading flags with a machine-specific starting configuration, but CPU-assisted cache misses are not auto-tuned: when the cache holds less than half the host experts, the log points to scripts/moe-cache-tune.py to measure the share on that machine. Programs pairing a draft context with a target context should set common\_params\_speculative\_draft::ctx\_paired so --fit and --moe-cache-fit count shared compute buffers once rather than twice.

<details><summary>References</summary>
<ul>
<li><a href="https://github.com/ggml-org/llama.cpp/releases/tag/b13338">2026-12-16 — llama.cpp b13338 shares draft and target compute buffers</a></li>

</ul>
</details>

**Tags**: `#llama.cpp`, `#MoE`, `#local inference`, `#CLI tooling`, `#open source`

---

<a id="item-tech-news-14"></a>
### [llama.cpp b13415 reworks automatic quantization type allocation](https://github.com/ggml-org/llama.cpp/releases/tag/b13415) ⭐️ 6.0/10

llama.cpp build b13415 ships a reworked \`quantize\` workflow \(PR \#33794\) that automatically assigns per-tensor quantization types using a degrade-one delta-KL heuristic and tensor-importance scores read from imatrix statistics. The release adds measured dKL probes computed during imatrix generation and a \`--target-scoring\` switch between CNIF-estimated and dKL-measured scoring, alongside options including \`--keep-bpw-state\`, \`--disable-tensor-importance\`, \`--target-size\`, \`--target-exclude\`, and \`--max-buffer-size\`; tensor processing is parallelized, and user-pinned \`--tensor-type\` entries are excluded from the optimizer. B/F16 types are included in target-bpw processing, and the release notes list tests for delta-KL, target bpw/size, state checkpoints, and pinned tensor handling. Prebuilt binaries are published for macOS Apple Silicon, iOS XCFramework, and Linux x64, arm64, and s390x with CPU, Vulkan, CUDA 12.8, and zDNN variants; the notes do not report measured quality or size tradeoffs.

github · github-actions\[bot\] · Dec 17, 12:11

**「Why per-tensor type selection matters」** llama.cpp&\#x27;s \`quantize\` tool does not apply a single quantization type to a whole GGUF model; it assigns a type per tensor while trying to stay within a target bits-per-weight budget or target file size, so the ranking of which tensors deserve higher precision drives the resulting quality. That ranking has relied on importance statistics read from an imatrix, combined with heuristics for tensor type and depth. This release adds measured degrade-one delta-KL probing as an alternative scoring path, exposed through a \`--target-scoring\` option that selects between the estimated CNIF score and the measured dKL score.

**「Impact for quantization users」** Anyone scripting GGUF quantization can now select measured delta-KL scoring with \`--target-scoring dkl\` instead of the estimated CNIF path, but per the changelog the measured mode depends on delta-KL probe rows being present in the imatrix, so imatrix files generated before this release would need probing or regeneration to supply them. The release also refactors \`llama\_model\_quantize\_params\` into a pure C interface and relocates new API entries &quot;to prevent brittle downstream apps failing&quot;, so applications linking libllama directly should recheck their quantization-parameter code, and the new target-bpw/target-size controls are explicitly flagged as experimental and subject to future removal.

**Tags**: `#llama.cpp`, `#quantization`, `#GGUF`, `#local LLM inference`, `#open source`

---

<a id="item-tech-news-15"></a>
### [Datasette Paper adds collaborative Markdown docs with embedded tables](https://simonwillison.net/2026/Dec/17/datasette-paper/) ⭐️ 6.0/10

Alex Garcia&\#x27;s Datasette Paper plugin, demonstrated in the Day 17 Datasette Advent video, lets multiple authors edit Markdown documents at the same time inside Datasette. Documents can embed a filtered Datasette table by pasting its URL, and slash commands add custom SQL queries. The demo closes with a custom embed plugin that renders a Leaflet map for a row in an earthquakes table, showing that embeds can be extended beyond the built-in widgets.

rss · Simon Willison · Dec 17, 21:14

**「Background」** Datasette Advent is a day-by-day December series of demos for Datasette, the open-source data exploration tool whose capabilities are extended through plugins. Horizon&\#x27;s December 13 and December 16 digests covered earlier installments in the same run — the shot-scraper \`video\` command and the datasette-agent sandbox plugin — both demonstrated by Simon Willison himself. Day 17 differs in being the first Advent video handed to a guest, frequent Datasette collaborator Alex Garcia, who ships Datasette Paper as a plugin rather than as core Datasette functionality.

**「Impact」** For Datasette users, the plugin combines narrative documentation with live filtered table views and query results in a single shared document, while the custom Leaflet example points to an extension path for domain-specific embeds.

<details><summary>References</summary>
<ul>
<li><a href="https://simonwillison.net/2026/Dec/15/fly-sprites-datasette-agent/">2026-12-16 — Datasette Agent gets sandboxed code execution via Fly.io Sprites plugin</a></li>
<li><a href="https://simonwillison.net/2026/Dec/13/shot-scraper-video/">2026-12-14 — shot-scraper video lets agents record browser sessions via YAML</a></li>

</ul>
</details>

**Tags**: `#Datasette`, `#collaborative editing`, `#Markdown`, `#plugins`, `#open source`

---

<a id="item-tech-news-16"></a>
### [vLLM adds segmentation and text-free pointing for Molmo 3](https://huggingface.co/blog/allenai/molmo3-vllm) ⭐️ 6.0/10

Allen AI published a Hugging Face blog post describing work to add two Molmo 3 output modes to vLLM: image segmentation and text-free pointing, in which the model indicates regions of an image without emitting accompanying text. The post frames this as an extension of the vLLM serving path for Molmo 3, an open vision-language model family, so that these spatial outputs can be produced through the inference stack rather than only through model-native code. Only the title and source metadata were available for this summary; the post&\#x27;s implementation approach, the vLLM version or commit required, whether code has been released, and any latency or accuracy figures are unconfirmed here.

rss · Hugging Face Blog · Dec 17, 19:24

**「Background」** Molmo 3, which Ai2 introduced in a December 3 blog post, uses attention-based pointing and segmentation heads for visual grounding rather than expressing all outputs as text \(tool-2-1, tool-2-3\). Those point and segmentation outputs require model-specific handling in an inference stack, which is the gap the vLLM integration addresses.

<details><summary>References</summary>
<ul>
<li>Adding segmentation and text-free pointing to vLLM for Molmo 3</li>
<li>Molmo 3: Bringing 3D understanding and grounding to an open vision ...</li>

</ul>
</details>

**Tags**: `#vLLM`, `#multimodal inference`, `#Molmo`, `#model serving`, `#computer vision`

---

<a id="item-tech-news-17"></a>
### [Meta&\#x27;s Louisiana AI data center tests Congress&\#x27; new permitting law](https://www.theverge.com/ai-artificial-intelligence/1058774/meta-ai-data-center-baaja-permitting-law) ⭐️ 6.0/10

Louisiana’s Public Service Commission approved Entergy’s proposal on Wednesday to build seven gas-fired power plants for Meta’s planned rural Louisiana AI data center, after debate over whether the plan complies with Congress’ new permitting law. The law, which President Donald Trump signed earlier this month, is intended to prevent data centers from raising residents’ utility bills, making the approval an early test of how those rules work in practice.

rss · The Verge · Dec 18, 02:01

**「Background」** The law being tested is the Bipartisan American Affordability and Jobs Act of 2026 \(BAAJA\), which was signed on December 3, 2026. It added provisions governing how data centers obtain and pay for electricity and grid costs.

**「Impact」** The approval advances Entergy’s seven gas-fired plants, and the contested question is whether Louisiana ratepayers will end up covering costs tied to serving Meta’s data center—the outcome the federal rules are meant to prevent.

<details><summary>References</summary>
<ul>
<li><a href="https://natlawreview.com/article/bipartisan-american-affordability-and-jobs-act-2026-key-data-center-power-and-grid">BAAJA Sets New Data Center Electricity and Grid Cost Rules</a></li>

</ul>
</details>

**Tags**: `#AI data centers`, `#energy policy`, `#utility regulation`, `#Meta`, `#permitting law`

---

<a id="item-tech-news-18"></a>
### [Viral clips claim GPT-6.3 Astra can extract private data from images](https://www.theverge.com/ai-artificial-intelligence/1058449/openai-gpt-astra-surveillance-machine) ⭐️ 6.0/10

Days after OpenAI released GPT-6.3 Astra, viral social media clips claimed the model can pull private information out of everyday images and video — reading lips, guessing PINs and passwords from obscured footage, reconstructing shredded documents, inferring text being typed, and deciphering a couple&\#x27;s argument captured at a basketball game. The Verge frames these as viral claims rather than demonstrated capabilities, writing that the model &quot;appears&quot; to have this ability &quot;or so an explosion of viral clips would have you believe.&quot; The available excerpt reports no independent testing, methodology, or OpenAI response, so the underlying capability and its limits remain unverified.

rss · The Verge · Dec 17, 18:53

**「Recent release context」** GPT-6.3 Astra is OpenAI&\#x27;s newly released flagship model. Horizon&\#x27;s December 14 digest reported that Astra had been generally available for about 48 hours as of December 13 and was notable for generating 2D and 3D animation and modeling; the viral clips now circulating concern a different use, inferring private details from images, video, and documents.

**「Mixed test results sharpen the privacy risk」** The Verge&\#x27;s own testing of the viral demos produced mixed results: GPT-6.3 Astra repeatedly reconstructed short handwritten sentences from pen movements, but struggled with other claimed tasks, according to a summary of that reporting. The practical concern is narrower than the clips suggest but still concrete — blurring or obscuring handwriting in video does not reliably protect it, while claims about lip-reading and password guessing remain unverified anecdotes rather than demonstrated capability.

<details><summary>References</summary>
<ul>
<li><a href="https://simonwillison.net/2026/Dec/13/astra-is-a-beast/">2026-12-14 — GPT-6.3 Astra generates video by writing a C++ animation engine</a></li>
<li><a href="https://www.unite.ai/gpt-6-3-astra-reconstructs-unseen-writing-in-mixed-privacy-tests/">GPT-6.3 Astra Reconstructs Unseen Writing in Mixed Privacy ...</a></li>

</ul>
</details>

**Tags**: `#AI privacy`, `#OpenAI`, `#AI safety`, `#surveillance`, `#viral claims`

---
{% endraw %}
