# 2026-12-17 生产候选台账

最终成功 0/15。已部署 15 个英文候选及 15 个简中镜像。下表每行同为 95/100，修订 0 次，#19 缺 GA4 Realtime 或 DebugView。

主词 | 英文 | 中文 | KD | 分数
---|---|---|---|---
|voice over audition slate examples|[EN](https://thechoicervoicer.me/voice-over-audition-slate-examples/)|[简中](https://thechoicervoicer.me/zh/voice-over-audition-slate-examples/)|22.1|95|
|voice over file naming conventions|[EN](https://thechoicervoicer.me/voice-over-file-naming-conventions/)|[简中](https://thechoicervoicer.me/zh/voice-over-file-naming-conventions/)|3.6|95|
|voice over client brief template|[EN](https://thechoicervoicer.me/voice-over-client-brief-template/)|[简中](https://thechoicervoicer.me/zh/voice-over-client-brief-template/)|8.8|95|
|voice actor resume examples|[EN](https://thechoicervoicer.me/voice-actor-resume-examples/)|[简中](https://thechoicervoicer.me/zh/voice-actor-resume-examples/)|33|95|
|voice acting cover letter examples|[EN](https://thechoicervoicer.me/voice-acting-cover-letter-examples/)|[简中](https://thechoicervoicer.me/zh/voice-acting-cover-letter-examples/)|31.5|95|
|voice acting callback preparation|[EN](https://thechoicervoicer.me/voice-acting-callback-preparation/)|[简中](https://thechoicervoicer.me/zh/voice-acting-callback-preparation/)|26.2|95|
|voice acting overlapping dialogue exercises|[EN](https://thechoicervoicer.me/voice-acting-overlapping-dialogue-exercises/)|[简中](https://thechoicervoicer.me/zh/voice-acting-overlapping-dialogue-exercises/)|17.1|95|
|voice acting walla exercises|[EN](https://thechoicervoicer.me/voice-acting-walla-exercises/)|[简中](https://thechoicervoicer.me/zh/voice-acting-walla-exercises/)|35|95|
|voice acting unreliable narrator exercises|[EN](https://thechoicervoicer.me/voice-acting-unreliable-narrator-exercises/)|[简中](https://thechoicervoicer.me/zh/voice-acting-unreliable-narrator-exercises/)|16.7|95|
|voice acting villain monologue exercises|[EN](https://thechoicervoicer.me/voice-acting-villain-monologue-exercises/)|[简中](https://thechoicervoicer.me/zh/voice-acting-villain-monologue-exercises/)|30.1|95|
|voice acting fourth wall break exercises|[EN](https://thechoicervoicer.me/voice-acting-fourth-wall-break-exercises/)|[简中](https://thechoicervoicer.me/zh/voice-acting-fourth-wall-break-exercises/)|30.1|95|
|voice over numbers practice|[EN](https://thechoicervoicer.me/voice-over-numbers-practice/)|[简中](https://thechoicervoicer.me/zh/voice-over-numbers-practice/)|14.4|95|
|voice over punch and roll recording|[EN](https://thechoicervoicer.me/voice-over-punch-and-roll-recording/)|[简中](https://thechoicervoicer.me/zh/voice-over-punch-and-roll-recording/)|4.2|95|
|voice over headphone bleed test|[EN](https://thechoicervoicer.me/voice-over-headphone-bleed-test/)|[简中](https://thechoicervoicer.me/zh/voice-over-headphone-bleed-test/)|29.8|95|
|audiobook character bible template|[EN](https://thechoicervoicer.me/audiobook-character-bible-template/)|[简中](https://thechoicervoicer.me/zh/audiobook-character-bible-template/)|13.4|95|

- main 1dfc963fe97a93a62c02aaea9732fd66ba1dc1c3，gh-pages 35cbbe5f793ee8ccd07f404ef3abc2ae07f96b92，Pages built。云端验收 49868829901，发布 49870333839。初次基线因缺 3 份测试说明失败，补齐后 49867138853 通过。未本地构建。
- Vitest 20/20，tsc 和 Vite 通过，Playwright 当批 66 passed，原套件 84 passed、2 skipped。生产源 HTML 30/30、内链 44/44、sitemap 222、双语首页和父页各 15 入口。6 次图片时序检查及 1 次按钮超时重测通过，60/60 场景及截图见 artifacts/daily1217/，首轮日志 qa.log，复测 retest.log。
- 全部 30 个 URL 的 G-4SMXSDGLW2 page_view g/collect 204。未获得 GA4 后台证据，按统一标准扣 5 分，不重复部署。三个替补未用，换词不能解决共同的证据缺口。
- 对表中每个 URL，GSC 未检查、未请求，Google 未核实；Bing 未提交、未核实；IndexNow 未提交。变更的 sitemap 未向两平台提交。两次预检仅 queued，详见 docs/seo/external-checks-2026-12-17.json。保留 FIFO，恢复原任务后先核身份，再仅查 GA4 后台并重评。
- 12/16、12/10 无新发布。历史 30 个 Google 已收录证据、0 个明确请求，152 个待查，trailer 的 4 次超时未加次数。新增 30 个暂缓，合计跟踪 212 个、积压 182 个。12 月 18 日和 24 日分别复查。
