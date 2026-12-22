# 猎场助手 · Hunt Companion

[中文官网](https://core5god.github.io/hunt-companion-download/) · [English](https://core5god.github.io/hunt-companion-download/en.html) · [开发更新日志](https://core5god.github.io/hunt-companion-download/#changelog) · [Changelog](https://core5god.github.io/hunt-companion-download/en.html#changelog)

[免费下载 Windows 版 / Download for Windows](https://core5god.github.io/hunt-companion-download/download/HuntCompanion-1.4.11-x64.msi) · [SHA256](download/SHA256SUMS.txt)

BEASTLE 独立开发的《猎杀：对决 1896》桌面工具。支持猎场地图、准星、英俄语音翻译、精彩回放、屏幕调色和在线战绩入口。1.4.11 的中英文界面共用一个安装包，点击助手右上角的 EN 或中文可随时切换。个人免费使用，禁止倒卖。仓库只提供介绍页、演示素材和安装包。

适用于 Windows 10 / 11 x64。安装包未签名，安装前请核对文件来源和校验值，保留系统安全保护。使用外部叠加存在账号风险，请先确认游戏规则。与 Crytek 无官方关联。

Hunt Companion is an independent Windows tool by BEASTLE for Hunt: Showdown 1896. One installer includes English and Chinese. Use the top-right language button to switch. Voice translation converts English and Russian into Chinese. Free for personal use. No resale.

The Windows 10 / 11 x64 installer is unsigned. Check the source and checksum before installation and keep Windows security enabled. External overlays may put your account at risk. Check the current game rules before use. Unaffiliated with Crytek.

## 1.4.11 · 2026-12-22

[中文更新日志](https://core5god.github.io/hunt-companion-download/#v1-4-11) · [English release notes](https://core5god.github.io/hunt-companion-download/en.html#v1-4-11)

- 语音翻译随《猎杀》启停。等待游戏时不采集声音，退出后释放模型和录音设备，保留开关。
- 保留原语音识别模型，减少重复识别。文字翻译改用处理器，闲置的翻译模型按需释放。
- RTX 5070 Ti 单机对比 1.4.10，英俄混用后专用显存从 1,249 MiB 降至 785 MiB，活跃期系统内存增加约 200 MiB。24 段合成语音最终译文一致，首次出字中位数均约 1.36 秒。模拟满载帧率基本持平。

- Voice starts with Hunt, captures no audio while waiting and releases its models and audio device when the game closes. Your choice is remembered.
- Fewer repeat passes with the same speech model. Text translation runs on the CPU, and idle translation models unload automatically.
- On one RTX 5070 Ti PC, mixed English and Russian speech used 785 MiB of VRAM, down from 1,249 MiB in 1.4.10, with about 200 MiB more active system RAM. All 24 synthetic clips had identical final translations. Median time to the first caption stayed near 1.36 seconds. Simulated full-load frame rates were similar.

## 1.4.10 · 2026-12-22

[中文更新日志](https://core5god.github.io/hunt-companion-download/#v1-4-10) · [English release notes](https://core5god.github.io/hunt-companion-download/en.html#v1-4-10)

- 安装时自选磁盘和目录。新语音组件跟随安装位置，已有的完整组件继续复用。
- 新增 11 款可独立换色的社区准星。优化英俄报点翻译，支持罗技 MIXLINE。
- 地图支持改键和演练，修复首次绘制异常。调色新增明基、高亮、电影和防雪盲。
- Choose the installation drive and folder. New voice downloads follow the app. Complete existing packs are reused.
- Pick from 11 new community crosshairs with individual colors. Voice translation now handles more Hunt callouts and supports Logitech MIXLINE.
- Rebind and test the map key. Fixed an intermittent blank map on launch and added BenQ, Bright, Cinema and Anti-glare styles.
