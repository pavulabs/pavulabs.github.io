# Pavu App

> Official plain-Markdown guide to Pavu, the local-first application security assistant developed by Pavu Labs. English and 简体中文 describe the same product and limitations.

Canonical website: https://pavu.org/
Reviewed: 2026-12-16
Discovery index: [llms.txt](https://pavu.org/llms.txt)

## English

### What Pavu is

Pavu is a desktop application security assistant for individuals, including people who use applications and AI coding agents with broad local permissions. It aims to make application network behavior and system changes visible, explain findings with evidence, and let the user decide what to do. The macOS application has a SwiftUI interface, a Network Content Filter system extension, an inventory helper, and a local Rust core for rules and storage.

Pavu for macOS is in public beta.

### Current download and verified limits

- **Pavu 0.2.1** for macOS, build **93**. The sidebar now uses the same brush P as the app icon.
- Package: signed, Apple-notarized universal DMG; the main App, network extension, and inventory helper contain **arm64 and x86_64** slices.
- Minimum OS for this package: **macOS 14**. macOS 13 compatibility is a target, not a supported configuration of this download.
- The 0.2.1 download was checked for integrity, signatures, notarization and both CPU architectures. Live file collection, permission recovery and blocking still need end-to-end checks on an installed build.
- Testing on Intel hardware remains pending. A November 1 upgrade test of 0.1.57-preview on macOS 27.0.1 reported a connection failure with the collection extension. Its status on 0.2.1 is unconfirmed.

The implemented product model, subject to available collection capabilities, includes:

- Application-attributed connection metadata: destination address/domain when available, port, protocol, direction, timestamps, and system-reported byte counts.
- Local IP-location lookup for country, city, network provider, and ASN when available.
- Host inventory such as launch items, listening ports, installed applications, system extensions, and security-setting state. Coverage depends on OS access and helper availability.
- Local rules and evidence-based findings, plus macOS notifications. Examples include unusual ports, large transfers, repeated connections, unsigned programs online, or suspicious system changes. A finding needs investigation; it does not prove malicious intent or that file contents were uploaded.
- In 0.2.1, limit a block to one exact domain or IP address, port and protocol. Choose five minutes, one hour or until you remove it in **My decisions**. A block does not guarantee that an existing transfer will stop.
- User-controlled blocking of a program's **new** connections and optional per-rule automatic blocking, off by default. Programs supplied with macOS are excluded, and decisions can be undone. This describes the implementation, not a successful blocking acceptance result for the current download.
- **File activity** optionally correlates file events and network connections by process and time. This proximity cannot prove that the app sent a particular file.
- **I approve this behavior** silences one rule. **I trust the app** silences all rule alerts for that executable, including high-risk alerts. Pavu stores a local SHA-256 fingerprint and checks the file again on refresh. A changed or unverifiable executable loses trust and matching behavior approvals. Revoke decisions under **My decisions**. Existing network blocks remain in effect.

### Privacy and evidence boundaries

Core monitoring, rules, and history operate locally. Activity history is kept for 24 hours by default; preferences and user decisions have a separate lifetime. Users can pause monitoring or clear activity history. IP locations are queried against a local database. Its periodic public database download can be switched to manual updating; observed IP addresses are not sent to a geolocation lookup service.

Pavu does not capture network payloads, decrypt TLS or collect document contents, messages, passwords, cookies or login tokens. File monitoring uses Apple Endpoint Security and is off by default. When enabled, it records metadata such as file paths, timestamps and process identity. App trust reads the selected executable locally to calculate its fingerprint. Pavu keeps the decision and fingerprint separately from the 24-hour activity history.

Missing permissions, unavailable collectors, and skipped rules must remain visible. An empty connection list while collection is unavailable does not mean the device is inactive or safe. The public preview does not establish a generally available hosted AI-analysis service; local rule analysis is the product's baseline.

### Install or evaluate

1. Read the [current download notes](https://pavu.org/#download), including the known limitation above.
2. Download the [universal DMG](https://pavu.org/downloads/Pavu-0.2.1-93-universal.dmg) and compare it with the [SHA-256 checksum](https://pavu.org/downloads/Pavu-0.2.1-93-universal.dmg.sha256).
3. Drag `Pavu.app` to Applications and open it there. Follow macOS prompts for its network extension and content filter when needed.
4. Check that Pavu reports **Collection running** before interpreting network records.
5. To see file events, start network monitoring and turn on **File activity → Collect file metadata**. If requested, open **System Settings → Privacy & Security → Full Disk Access** and allow **Pavu Network Filter**. Return to Pavu to retry and check the collection status.

For upgrades from 0.1.17-preview or earlier, follow the homepage's migration note: unblock everything in the old App, quit it, and move it to the Trash before installing the new identity. Those older data/settings are not shared with the newer App identity.

### Other platforms, source, and licensing

- **Linux:** collector prototype; no supported Linux App is offered on this website.
- **Windows:** a supported public product is planned; no supported Windows product download is offered on this website.
- **Android:** planned.
- **License:** Pavu uses Apache License 2.0; bundled dependencies keep their own licenses. See [licenses](https://pavu.org/product-license.html). Product source is being prepared for public access; do not assume a private repository is publicly readable.

## 简体中文

### Pavu 是什么

Pavu 是 Pavu Labs 开发的、面向个人用户的桌面应用安全助手，也面向使用高权限应用和 AI 编程 Agent 的用户。它希望让应用的联网行为和系统变化可见，用证据解释风险发现，并由用户决定如何处理。macOS App 包含 SwiftUI 界面、Network Content Filter 系统扩展、主机清单辅助服务，以及负责规则和存储的本地 Rust Core。

Pavu 的 macOS 版目前处于公测阶段。

### 当前下载及验证边界

- macOS 版 **Pavu 0.2.1**，构建号 **93**。侧边栏现已使用与应用图标一致的毛笔 P。
- 安装包：已签名并通过 Apple 公证的通用 DMG；主 App、网络扩展和主机清单辅助服务均包含 **arm64 与 x86_64** 架构。
- 此安装包的最低系统为 **macOS 14**。兼容 macOS 13 是目标，不代表当前下载已支持。
- 已核对 0.2.1 下载包的完整性、签名、公证和两种处理器架构。实际文件采集、权限恢复和联网阻断仍需安装后做端到端验证。
- Intel 真机验收待完成。11 月 1 日在 macOS 27.0.1 上升级到 0.1.57-preview 时曾遇到采集扩展连接失败，尚未确认 0.2.1 是否仍存在这一问题。

在对应采集能力可用时，产品已实现的功能包括：

- 按应用展示连接元数据：系统可提供的目标地址或域名、端口、协议、方向、时间和收发字节数。
- 使用本地 IP 位置数据库查询可用的国家、城市、网络运营商和 ASN 信息。
- 查看自启动项、监听端口、已安装应用、系统扩展和安全设置等主机清单；覆盖范围取决于系统权限及辅助服务是否可用。
- 本地规则、带证据的风险发现和 macOS 通知，例如非常用端口、大量传输、周期性连接、未签名程序联网或可疑系统变化。发现表示需要核实，不证明恶意意图，也不证明文件正文已上传。
- 0.2.1 支持按确切域名或 IP 地址、端口和协议限制阻断范围。可选择 5 分钟、1 小时，或持续到你在“我的决定”中手动解除。无法保证正在进行的传输会中断。
- 用户禁止某个程序新建连接，或为单条规则开启默认关闭的自动阻断；macOS 自带程序不在阻断范围内，决定可以撤销。这是实现范围，不代表当前下载的阻断验收已经通过。
- 可选的“文件活动”按进程和时间关联文件事件与网络连接。两者时间相近不能证明应用发送了特定文件。
- “我认可此行为”只关闭一条规则的提醒。“我信任此应用”关闭该可执行文件的全部规则提醒，包括高风险提醒。Pavu 在本机保存 SHA-256 指纹，每次刷新时复核。文件变化或无法核验时，Pavu 会撤销应用信任和同一身份的行为认可。也可在“我的决定”中手动撤销。已有联网阻断保持不变。

### 隐私与证据边界

核心监测、规则和历史查询在本机运行。活动历史默认保留 24 小时，偏好和用户决定有独立的保留周期；用户可以暂停监测或清除活动历史。IP 位置在本地数据库查询，定期下载公开数据库更新可改为手动更新；观察到的 IP 地址不会发送给远程位置查询服务。

Pavu 不采集网络通信正文，不解密 TLS，也不收集文档内容、消息、密码、Cookie 或登录令牌。文件采集使用 Apple Endpoint Security，默认关闭。开启后仅记录文件路径、时间、进程身份等元数据。信任应用时，Pavu 在本机读取所选可执行文件来计算指纹。信任决定和指纹单独保存，不随 24 小时活动历史过期。

缺失权限、采集不可用和规则跳过必须明确显示。采集不可用时连接列表为空，不能理解为没有活动或安全。公开预览版尚未建立普遍可用的托管 AI 分析服务，本地规则分析是产品基础。

### 安装与试用

1. 阅读[当前下载说明](https://pavu.org/#download)及上方已知限制。
2. 下载[通用 DMG](https://pavu.org/downloads/Pavu-0.2.1-93-universal.dmg)，并对照 [SHA-256 校验值](https://pavu.org/downloads/Pavu-0.2.1-93-universal.dmg.sha256)。
3. 将 `Pavu.app` 拖到“应用程序”文件夹，在那里打开；需要时按 macOS 提示批准网络扩展和内容过滤器。
4. 确认界面显示“真实采集运行中”后，再查看实时连接记录。
5. 如需查看文件事件，请先启动网络采集，再到“文件活动”开启“采集文件元数据”。若提示缺少权限，在“系统设置 → 隐私与安全性 → 完全磁盘访问权限”中打开 **Pavu Network Filter**。返回 Pavu 后会自动重试，请核对采集状态。

从 0.1.17-preview 或更早版本升级时，遵照首页的迁移说明：先在旧 App 中解除全部阻断，退出并将旧 App 移到废纸篓，再安装使用新标识的版本。更早版本的数据和设置不与新标识共用。

### 其他平台、源码与许可

- **Linux：**采集原型阶段，本站不提供已受支持的 Linux App。
- **Windows：**公开受支持产品仍在规划，本站不提供已受支持的 Windows 产品下载。
- **Android：**规划中。
- **许可：**Pavu 采用 Apache License 2.0，所含依赖各自遵循其许可证，见[许可证页面](https://pavu.org/product-license.html)。产品源码正在准备公开，不应假设私有仓库可公开读取。

## Official links / 官方入口

- [Pavu homepage / 官网](https://pavu.org/)
- [Privacy / 隐私](https://pavu.org/#privacy)
- [Downloads / 下载](https://pavu.org/#download)
- [Pavu Labs on GitHub](https://github.com/pavulabs)
- [About and feedback / 关于与反馈](https://pavu.org/#about)
